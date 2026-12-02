// Post-build: writes dist/<route>/index.html for each public route and each catalogue product, with its own
// <head> tags, JSON-LD and readable text, so crawlers that skip JavaScript (GPTBot, PerplexityBot, etc.) see
// real content. Also writes dist/sitemap.xml (with image entries). React's createRoot replaces #root on load.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, SITE, businessSchema, websiteSchema, faqSchema, productHead, productSchema, blogPostSchema } from '../src/seo/pages.js';
import { POSTS, postPath } from '../src/blog/posts.js';
import { LANDINGS, landingProducts, landingSchema } from '../src/seo/landing.js';
import { img, srcSet } from '../src/utils/img.js';
import { productPath } from '../src/utils/slug.js';
import { productContext, ORDER_STEPS } from '../src/seo/productGuide.js';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
// Products come from the live API (what the CMS bulk upload writes); the JSON file is the offline fallback.
const API = process.env.VITE_API_BASE_URL || 'https://divine-home-backend.onrender.com';
const loadProducts = async () => {
  try {
    const res = await fetch(`${API}/api/products`, { signal: AbortSignal.timeout(90000) }); // Render may cold-start
    const data = await res.json();
    if (Array.isArray(data) && data.length) {
      console.log(`seo: ${data.length} products from API`);
      return data;
    }
    throw new Error('empty product list');
  } catch (err) {
    console.warn(`seo: API unavailable (${err.message}), using scripts/catalogue-products.json`);
    return JSON.parse(readFileSync(new URL('./catalogue-products.json', import.meta.url), 'utf8'));
  }
};
const seen = new Set();
const products = (await loadProducts()).filter((p) => {
  const path = productPath(p);
  if (!p.title || !p.category || seen.has(path)) return false; // two products with the same title share one URL
  seen.add(path);
  return true;
});
// Offline snapshot for the browser: src/utils/products.js falls back to /catalogue.json when the API is down.
writeFileSync(join(dist, 'catalogue.json'), JSON.stringify(products.map((p) => ({ ...p, _id: p._id || p.sku }))));
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// A schema can be passed as [id, obj]: the id matches the one the React page uses with setJsonLd(), so the
// runtime replaces the pre-rendered block instead of adding a duplicate.
const ld = (s) => {
  const [id, obj] = Array.isArray(s) ? s : [null, s];
  return `<script type="application/ld+json"${id ? ` id="${id}"` : ''}>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
};
const abs = (src) => (src.startsWith('http') ? src : `${SITE}${src}`);

// Plain-HTML header and footer links, so crawlers that read the pre-rendered page see the site structure
// (React replaces #root, including these, with the real header and footer).
const NAV = `<nav><a href="/">Divine Home India</a> · <a href="/collections">Catalogue</a> · <a href="/serving-trays">Serving trays</a> · <a href="/leather-trays">Leather trays</a> · <a href="/crockery-wholesale">Crockery</a> · <a href="/corporate-gift-trays">Corporate gifts</a> · <a href="/hotel-restaurant-serveware">Hotels &amp; restaurants</a> · <a href="/wholesale">Wholesale</a> · <a href="/blog">Blog</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></nav>`;
const FOOT = `<footer><p><a href="/about">About us</a> · <a href="/contact">Contact</a> · <a href="/wholesale">Wholesale price list</a> · <a href="/home-decor-wholesaler">Home decor wholesaler</a> · <a href="/delhi-ncr">Delhi NCR showroom</a></p><p>Divine Home India, 1st Floor, 15A/47, WEA, Karol Bagh, New Delhi 110005 · +91 84594 95594</p></footer>`;

const writePage = (path, { title, description, image, preload }, schemas, body) => {
  const url = `${SITE}${path === '/' ? '/' : path}`;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    image ? `<meta property="og:image" content="${esc(image)}" />` : '',
    // LCP image (blog cover) discoverable straight from the HTML
    preload ? `<link rel="preload" as="image" href="${esc(preload.href)}"${preload.srcset ? ` imagesrcset="${esc(preload.srcset)}" imagesizes="${esc(preload.sizes)}"` : ''} fetchpriority="high" />` : '',
    ...schemas.map(ld),
  ].filter(Boolean).join('\n    ');

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '');
  if (image) html = html.replace(/<meta property="og:image"[^>]*>/, '');
  html = html
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root"><div style="max-width:960px;margin:40px auto;padding:0 16px;font-family:sans-serif">${NAV}${body}${FOOT}</div></div>`);

  const outDir = path === '/' ? dist : join(dist, path.slice(1));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
};

const byCategory = products.reduce((acc, p) => ((acc[p.category] ||= []).push(p), acc), {});
const catalogueLinks = Object.entries(byCategory)
  .map(([cat, list]) => `<h2>${esc(cat)}</h2><ul>${list.map((p) => `<li><a href="${productPath(p)}">${esc(p.title)}</a></li>`).join('')}</ul>`)
  .join('\n');

const blogLinks = `<ul>${POSTS.map((p) => `<li><a href="${postPath(p)}">${esc(p.title)}</a>: ${esc(p.excerpt)}</li>`).join('')}</ul>`;
const extraBody = { '/collections': catalogueLinks, '/blog': blogLinks, '/': `<h2>Guides for tray buyers</h2>${blogLinks}` };

for (const [path, page] of Object.entries(PAGES)) {
  const body = extraBody[path] ? `${page.body}\n${extraBody[path]}` : page.body;
  writePage(path, page, [businessSchema(), path === '/' ? websiteSchema() : null, page.faq ? faqSchema() : null].filter(Boolean), body);
}
console.log(`seo: ${Object.keys(PAGES).length} pages`);

const link = (x) => `<a href="${productPath(x)}">${esc(x.title)}</a>`;
const productContextHtml = (p) => {
  const c = productContext(p, products);
  return `<h2>About the ${esc(p.designName || p.title)} design</h2>
${c.seriesNote ? `<p>${esc(c.seriesNote)}</p>` : ''}
${c.sizes.length ? `<p>Sizes in this design: ${esc(c.sizes.join(', '))}. Pieces can vary slightly by batch, so ask us for the current list.</p>` : ''}
<p>Who stocks it: ${esc(c.buyers)}.</p>
${c.sameDesign.length ? `<p>Same print, other pieces: ${c.sameDesign.map(link).join(', ')}</p>` : ''}
<p>See the full range on <a href="${c.landing.path}">${esc(c.landing.label)}</a> and <a href="${c.also.path}">${esc(c.also.label.toLowerCase())}</a>, or read our <a href="${c.guide.path}">${esc(c.guide.label.toLowerCase())}</a>.</p>
<h2>How to order ${p.designNo ? `design ${esc(p.designNo)}` : 'this design'} wholesale</h2>
<ol>${ORDER_STEPS.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
${c.sameSeries.length ? `<h3>More from the ${esc(p.series)}</h3><ul>${c.sameSeries.map((x) => `<li>${link(x)}</li>`).join('')}</ul>` : ''}`;
};

for (const p of products) {
  const path = productPath(p);
  const specs = Object.entries(p.specs || {}).filter(([, v]) => v).map(([k, v]) => `<li>${esc(k)}: ${esc(v)}</li>`).join('');
  const body = `<p><a href="/">Home</a> / <a href="/collections">Catalogue</a> / ${esc(p.category)}</p>
<h1>${esc(p.title)}</h1>
<p>${esc(p.category)} · ${esc(p.series)}${p.designNo ? ` · Design no. ${esc(p.designNo)}` : ''} · SKU ${esc(p.sku)}</p>
${(p.images || []).map((src, i) => `<img src="${esc(src)}" alt="${esc(p.title)}${i ? ` photo ${i + 1}` : ''}" width="480" loading="lazy" />`).join('\n')}
<p>${esc(p.description)}</p>
${specs ? `<ul>${specs}</ul>` : ''}
${productContextHtml(p)}`;
  writePage(path, productHead(p, path), [['product-ld', productSchema(p, path)]], body);
}
console.log(`seo: ${products.length} product pages`);

for (const post of POSTS) {
  const path = postPath(post);
  const faq = (post.faq || []).map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('');
  const body = `<p><a href="/">Home</a> / <a href="/blog">Blog</a> / ${esc(post.category)}</p>
<h1>${esc(post.title)}</h1>
<p>By the Divine Home India team · ${esc(post.date)}</p>
<img src="${esc(post.cover)}" alt="${esc(post.coverAlt)}" width="960" />
${post.body}
${faq ? `<h2>Frequently asked questions</h2>${faq}` : ''}`;
  const preload = { href: img(post.cover, 960), srcset: srcSet(post.cover, [480, 960, 1600]), sizes: '(min-width: 1024px) 1024px, 100vw' };
  writePage(path, { title: post.metaTitle || post.title, description: post.description, image: abs(post.cover), preload }, [['blog-ld', blogPostSchema(post, path)]], body);
}
console.log(`seo: ${POSTS.length} blog posts`);

// Keyword landing pages (/serving-trays, /leather-trays, /delhi-ncr)
for (const [path, page] of Object.entries(LANDINGS)) {
  const list = landingProducts(page, products);
  const faq = page.faq.map(([q, ans]) => `<h3>${esc(q)}</h3><p>${esc(ans)}</p>`).join('');
  const guideLinks = page.guides.map((s) => POSTS.find((p) => p.slug === s)).filter(Boolean)
    .map((p) => `<li><a href="${postPath(p)}">${esc(p.title)}</a></li>`).join('');
  const body = `<p><a href="/">Home</a> / ${esc(page.eyebrow)}</p>
<h1>${esc(page.h1)}</h1>
<p>${esc(page.intro)}</p>
<h2>The 2026–27 range</h2>
<ul>${list.map((p) => `<li><a href="${productPath(p)}">${esc(p.title)}</a></li>`).join('')}</ul>
${page.sections}
<h2>Frequently asked questions</h2>${faq}
<h2>Buying guides</h2><ul>${guideLinks}</ul>`;
  writePage(path, { title: page.title, description: page.description, image: abs(page.image) },
    [['landing-ld', [businessSchema(), ...landingSchema(path, page, list, SITE)]]], body);
}
console.log(`seo: ${Object.keys(LANDINGS).length} landing pages`);

// Vercel serves dist/404.html with a real 404 status for URLs that match no file and no rewrite
// (vercel.json only rewrites known routes), so junk URLs are no longer soft-404s.
writeFileSync(join(dist, '404.html'), template
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | Divine Home India</title>')
  .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>'));
console.log('seo: 404.html written');

const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...Object.keys(PAGES).map((p) => ({ loc: `${SITE}${p === '/' ? '/' : p}`, images: [] })),
  ...Object.entries(LANDINGS).map(([p, l]) => ({ loc: `${SITE}${p}`, images: [abs(l.image)] })),
  ...POSTS.map((p) => ({ loc: `${SITE}${postPath(p)}`, images: [abs(p.cover)] })),
  ...products.map((p) => ({ loc: `${SITE}${productPath(p)}`, images: (p.images || []).map(abs) })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod>${u.images.map((i) => `<image:image><image:loc>${esc(i)}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`;
// /sitemap.xml itself is served live from the backend (vercel.json rewrite); this build-time copy is a backup.
writeFileSync(join(dist, 'sitemap-static.xml'), sitemap);
console.log(`seo: sitemap-static.xml written (${urls.length} urls)`);
