// One shared, resilient product loader for every public page.
// The API runs on Render and can be slow or briefly unreachable (cold start, mobile data),
// which used to leave Home "New arrivals" and Collections empty. Now:
//   1. show the last good list from localStorage instantly (stale-while-revalidate),
//   2. fetch with a timeout and retry with backoff,
//   3. fall back to /catalogue.json (snapshot written at build time).
import { useEffect, useState } from 'react';
import { API_BASE_URL } from './api';

const KEY = 'dhi_products_v2';
let memory = null;
let inflight = null;
let liveData = null;
// true only when this exact list came from the live API (not cache or the build snapshot)
export const isLiveList = (list) => !!list && list === liveData;

export function cachedProducts() {
  if (memory) return memory;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && Array.isArray(saved.d) && saved.d.length) {
      memory = saved.d;
      return memory;
    }
  } catch { /* storage blocked */ }
  return null;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

// Same-origin snapshot written at build time: arrives in milliseconds from the CDN, so first-time visitors
// and Googlebot see real products immediately even while the API on Render is waking up.
let snapshotPromise = null;
export function loadSnapshot() {
  if (!snapshotPromise) {
    snapshotPromise = getJson('/catalogue.json', 10000)
      .then((d) => (Array.isArray(d) && d.length ? d : null))
      .catch(() => null);
  }
  return snapshotPromise;
}

export function loadProducts() {
  if (inflight) return inflight;
  inflight = (async () => {
    let lastErr;
    for (let i = 0; i < 3; i++) {
      try {
        const data = await getJson(`${API_BASE_URL}/api/products`, 20000 + i * 10000);
        if (Array.isArray(data) && data.length) {
          memory = data;
          liveData = data;
          try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: data })); } catch { /* quota */ }
          return data;
        }
        throw new Error('empty product list');
      } catch (err) {
        lastErr = err;
        if (i < 2) await wait(1200 * (i + 1));
      }
    }
    if (memory) return memory;
    const snap = await loadSnapshot();
    if (snap) {
      memory = snap;
      return snap;
    }
    throw lastErr || new Error('products unavailable');
  })().finally(() => { inflight = null; });
  return inflight;
}

export function useProducts() {
  const [products, setProducts] = useState(() => cachedProducts() || []);
  const [loading, setLoading] = useState(() => !cachedProducts());
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    let gotLive = false;
    if (!cachedProducts()) {
      loadSnapshot().then((snap) => {
        if (alive && snap && !gotLive) { setProducts(snap); setLoading(false); }
      });
    }
    loadProducts()
      .then((d) => { gotLive = true; return d; })
      .then((d) => { if (alive) { setProducts(d); setError(null); setLoading(false); } })
      .catch((e) => { if (alive) { setError(e); setLoading(false); } });
    return () => { alive = false; };
  }, []);

  const retry = () => {
    setLoading(true);
    loadProducts()
      .then((d) => { setProducts(d); setError(null); setLoading(false); })
      .catch((e) => { setError(e); setLoading(false); });
  };

  return { products, loading, error, retry };
}

const up = (v) => String(v || '').toUpperCase();
export const isNewArrival = (p) => !!p.isNewArrival || up(p.badge) === 'NEW ARRIVAL';
export const isBestseller = (p) => !!p.isBestseller || up(p.badge) === 'BESTSELLER';
const hasStudio = (p) => ((p.images?.[0] || '').includes('/d2c/') ? 1 : 0);
export const byPhotoFirst = (a, b) => hasStudio(b) - hasStudio(a);

// Loose text match: every word of the query must appear somewhere in the product.
const norm = (s) => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
export const haystack = (p) =>
  norm([p.title, p.designName, p.series, p.category, p.sku, p.designNo, p.description].join(' '));
export function matchesText(p, q) {
  const words = norm(q).split(' ').filter((w) => w && w !== 'series' && w !== 'and');
  if (!words.length) return true;
  const h = haystack(p);
  return words.every((w) => h.includes(w));
}
export const sameText = (a, b) => norm(a) === norm(b);
export function sameSeries(productSeries, wanted) {
  const a = norm(productSeries).replace(/\bseries\b/g, '').trim();
  const b = norm(wanted).replace(/\b(series|artistic|collection)\b/g, '').trim();
  if (!a || !b) return false;
  return a === b || a.startsWith(b) || b.startsWith(a);
}
