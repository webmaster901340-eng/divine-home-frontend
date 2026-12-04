// Helpers for the installable "app" experience on phones (PWA).

export const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);

export const isIOS = () =>
  typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);

// Buyer details + last quote are remembered on this phone so a repeat dealer never retypes.
const BUYER_KEY = 'dhi_buyer';
const LAST_KEY = 'dhi_last_quote';

const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };

export const loadBuyer = () => read(BUYER_KEY) || {};
export const saveBuyer = ({ name = '', company = '', email = '', phone = '', city = '' }) =>
  write(BUYER_KEY, { name, company, email, phone, city });

export const loadLastQuote = () => read(LAST_KEY);
export const saveLastQuote = (cart) =>
  write(LAST_KEY, {
    at: Date.now(),
    items: cart.map(({ _id, title, designName, designNo, sku, slug, category, series, images, image, moq, quantity }) =>
      ({ _id, title, designName, designNo, sku, slug, category, series, images: (images || []).slice(0, 1), image, moq, quantity })),
  });

export const openSearch = () => window.dispatchEvent(new CustomEvent('dhi:open-search'));
