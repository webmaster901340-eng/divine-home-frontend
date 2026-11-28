import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { img, onImgError } from '../utils/img';
import {
  useProducts, isNewArrival, isBestseller, byPhotoFirst, matchesText, sameText, sameSeries,
} from '../utils/products';

// Filters live in the URL (single source of truth), so links from the navbar, home page,
// footer, search and the back button always show the right products. All filtering is done
// on the client from one cached product list, so a category can never come back "empty"
// because of a slow or failed API call.

const CATEGORY_INFO = {
  'Artisan Trays & Platters': {
    image: '/images/d2c/dhi-2606-1.jpg',
    desc: 'Mango wood tray sets with hand-printed designs: peacock, Kalamkari, elephant, butterfly and more. Natural grain, so no two pieces are identical.',
  },
  'Trays & Serving Platters': {
    image: '/images/site/site-hero-a-2.jpg',
    desc: 'Printed decorative tray sets in our Ellite, Premium and Glass Foil series. Rectangle, square, round and oval sets with matching coasters and candy boxes.',
  },
  'Organizers & Holders': {
    image: '/images/d2c/dhi-lc-black-1.jpg',
    desc: 'Leatherette tray and organiser sets, desk and tissue organisers, napkin holders and cutlery holders for homes, offices and hotel rooms.',
  },
  'Tableware & Dining': {
    image: '/images/site/site-hero-c-1.jpg',
    desc: 'Ceramic snack bowl sets with gold stands, revolving snack sets, candy sets in gift boxes and serving pieces for the festive season.',
  },
  Crockery: {
    image: '/images/site/site-hero-d-1.jpg',
    desc: 'Ceramic crockery in our signature tray designs, plus mug sets, sippers and tumblers, so shops can sell a complete matching look.',
  },
};

const DEFAULT_BANNER = {
  image: '/images/site/site-hero-a-1.jpg',
  desc: 'Every design in our current range, for shops, distributors, hotels and gifting companies. Add the pieces you want to your quote basket and we will reply with trade prices and stock.',
};
const BEST_BANNER = {
  image: '/images/site/site-hero-b-1.jpg',
  desc: 'The designs our dealers reorder most, season after season. A safe first order for a new shop shelf.',
};
const NEW_BANNER = {
  image: '/images/site/site-hero-c-1.jpg',
  desc: 'The latest tray designs, serving sets and gift lines added to the 2026-27 range.',
};

const Chip = ({ active, onClick, children, count }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`shrink-0 whitespace-nowrap px-4 py-2 text-[12px] tracking-[0.06em] border transition-colors duration-300 cursor-pointer ${
      active ? 'bg-stone-900 border-stone-900 text-white' : 'bg-white border-stone-300 text-stone-700 hover:border-stone-900'
    }`}
  >
    {children}
    {typeof count === 'number' && <span className={`ml-1.5 ${active ? 'text-stone-300' : 'text-stone-400'}`}>{count}</span>}
  </button>
);

const Collections = () => {
  const [params, setParams] = useSearchParams();
  const { products: all, loading, error, retry } = useProducts();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(() => [...new Set(all.map((p) => p.category).filter(Boolean))], [all]);
  const seriesList = useMemo(() => [...new Set(all.map((p) => p.series).filter(Boolean))], [all]);

  // Read filters from the URL. Old links sent design names as "category" (e.g. ?category=Elegant Vector);
  // anything that is not a real category is treated as a search so those links still work.
  let category = params.get('category') || '';
  let q = params.get('q') || '';
  if (category === 'All Categories') category = '';
  if (category && categories.length && !categories.some((c) => sameText(c, category))) {
    q = q || category;
    category = '';
  }
  const series = params.get('series') && params.get('series') !== 'All Series' ? params.get('series') : '';
  const design = params.get('design') && params.get('design') !== 'All Designs' ? params.get('design') : '';
  const best = params.get('bestsellers') === 'true';
  const fresh = params.get('new') === 'true';

  const [searchText, setSearchText] = useState(q);
  useEffect(() => setSearchText(q), [q]);

  const setParam = (changes) => {
    const next = new URLSearchParams(params);
    // drop a legacy "category-as-search" value once the user starts filtering
    if (next.get('category') && categories.length && !categories.some((c) => sameText(c, next.get('category')))) {
      if (!next.get('q')) next.set('q', next.get('category'));
      next.delete('category');
    }
    Object.entries(changes).forEach(([k, v]) => {
      if (v === '' || v === null || v === undefined || v === false) next.delete(k);
      else next.set(k, v === true ? 'true' : v);
    });
    setParams(next);
  };

  const base = useMemo(() => all.filter((p) => {
    if (category && !sameText(p.category, category)) return false;
    if (series && !sameSeries(p.series, series)) return false;
    if (best && !isBestseller(p)) return false;
    if (fresh && !isNewArrival(p)) return false;
    if (q && !matchesText(p, q)) return false;
    return true;
  }), [all, category, series, best, fresh, q]);

  const products = useMemo(
    () => {
      const list = base.filter((p) => !design || matchesText(p, design) || sameText(p.designNo, design)).sort(byPhotoFirst);
      // when searching, products whose name/design matches come before ones that only mention it in the description
      const term = q || design;
      if (!term) return list;
      const strong = (p) => (matchesText({ title: p.title, designName: p.designName, sku: p.sku, designNo: p.designNo }, term) ? 1 : 0);
      return [...list].sort((a, b) => strong(b) - strong(a));
    },
    [base, design, q],
  );

  const designNames = useMemo(
    () => [...new Set(base.map((p) => (p.designName || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [base],
  );

  const countIn = (fn) => all.filter(fn).length;
  const activeCount = [category, series, design, q, best, fresh].filter(Boolean).length;

  const banner = best ? BEST_BANNER : fresh ? NEW_BANNER : (CATEGORY_INFO[categories.find((c) => sameText(c, category))] || DEFAULT_BANNER);
  const heading = best ? 'Bestsellers' : fresh ? 'New Arrivals' : category ? `Wholesale ${category}` : series ? series : 'Wholesale Catalogue 2026-27';

  const resetAll = () => setParams(new URLSearchParams());

  const submitSearch = (e) => {
    e.preventDefault();
    setParam({ q: searchText.trim(), design: '' });
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-16">
      {/* Banner */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <img
          key={banner.image}
          src={img(banner.image, 1600)}
          onError={onImgError(banner.image)}
          alt={`${heading} - Divine Home India`}
          className="absolute inset-0 w-full h-full object-cover opacity-60 dhi-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-stone-300 mb-4">
            <Link to="/" className="hover:text-[#E2C58B] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/collections" className="hover:text-[#E2C58B] transition-colors">Collections</Link>
            {category && (<><span aria-hidden="true">/</span><span className="text-[#E2C58B]">{category}</span></>)}
          </nav>
          <h1 key={heading} className="font-serif text-[34px] sm:text-6xl leading-[1.05] tracking-tight dhi-rise">{heading}</h1>
          <p key={banner.desc} className="mt-5 text-stone-200 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto dhi-rise" style={{ animationDelay: '120ms' }}>
            {banner.desc}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quick chips: scroll sideways on phones */}
        <div className="sticky top-[72px] lg:top-24 z-30 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 bg-[#FDFBF7]/95 backdrop-blur border-b border-stone-200 py-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <Chip active={!activeCount} onClick={resetAll} count={all.length || undefined}>All</Chip>
            <Chip active={fresh} onClick={() => setParam({ new: !fresh, bestsellers: '' })} count={countIn(isNewArrival) || undefined}>New arrivals</Chip>
            <Chip active={best} onClick={() => setParam({ bestsellers: !best, new: '' })} count={countIn(isBestseller) || undefined}>Bestsellers</Chip>
            {categories.map((c) => (
              <Chip key={c} active={sameText(c, category)} onClick={() => setParam({ category: sameText(c, category) ? '' : c, design: '' })} count={countIn((p) => p.category === c)}>
                {c}
              </Chip>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-10 pt-6 sm:pt-8">
          {/* Mobile filter toggle */}
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
            className="lg:hidden flex items-center justify-between w-full border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-900"
          >
            <span>Search, series &amp; design{activeCount ? ` (${activeCount} active)` : ''}</span>
            <span className="text-lg leading-none">{filtersOpen ? '−' : '+'}</span>
          </button>

          {/* Sidebar */}
          <aside className={`${filtersOpen ? 'block' : 'hidden'} lg:block lg:col-span-1 space-y-8 lg:sticky lg:top-44 h-fit`}>
            <form onSubmit={submitSearch} role="search">
              <label htmlFor="cat-search" className="text-[11px] uppercase tracking-[0.18em] text-stone-500 font-semibold block mb-2">Search the range</label>
              <div className="flex border border-stone-300 bg-white focus-within:border-stone-900 transition-colors">
                <input
                  id="cat-search"
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Peacock, leather, 5001..."
                  className="flex-1 min-w-0 px-3 py-2.5 text-sm bg-transparent focus:outline-none"
                />
                <button type="submit" className="px-3 text-xs uppercase tracking-[0.12em] font-semibold text-stone-900 cursor-pointer">Go</button>
              </div>
            </form>

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-stone-500 font-semibold">Catalogue series</span>
                {activeCount > 0 && (
                  <button type="button" onClick={resetAll} className="text-xs text-[#7a5c25] underline underline-offset-4 cursor-pointer">Clear all</button>
                )}
              </div>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {seriesList.map((s) => {
                  const on = !!series && sameSeries(s, series);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setParam({ series: on ? '' : s, design: '' })}
                      className={`text-left px-3 py-2 text-[13px] transition-colors cursor-pointer ${on ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {designNames.length > 0 && (
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-stone-500 font-semibold block mb-3">Design</span>
                <div className="flex flex-wrap lg:flex-col gap-1.5 max-h-72 overflow-y-auto pr-1">
                  {designNames.map((d) => {
                    const on = !!design && sameText(d, design);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setParam({ design: on ? '' : d })}
                        className={`text-left px-3 py-2 text-[13px] transition-colors cursor-pointer ${on ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'}`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>

          {/* Grid */}
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <p className="text-sm text-stone-600" aria-live="polite">
                {loading && !all.length ? 'Loading the catalogue…' : `${products.length} ${products.length === 1 ? 'product' : 'products'}`}
                {q && <> for “<span className="text-stone-900">{q}</span>”</>}
              </p>
              {(q || design || series) && (
                <div className="flex gap-2 flex-wrap">
                  {q && <button type="button" onClick={() => setParam({ q: '' })} className="text-xs border border-stone-300 px-2.5 py-1 hover:border-stone-900 cursor-pointer">“{q}” ✕</button>}
                  {series && <button type="button" onClick={() => setParam({ series: '' })} className="text-xs border border-stone-300 px-2.5 py-1 hover:border-stone-900 cursor-pointer">{series} ✕</button>}
                  {design && <button type="button" onClick={() => setParam({ design: '' })} className="text-xs border border-stone-300 px-2.5 py-1 hover:border-stone-900 cursor-pointer">{design} ✕</button>}
                </div>
              )}
            </div>

            {loading && !all.length ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i}>
                    <div className="aspect-[4/5] dhi-shimmer" />
                    <div className="h-3 w-1/3 mt-4 dhi-shimmer" />
                    <div className="h-4 w-4/5 mt-2 dhi-shimmer" />
                  </div>
                ))}
              </div>
            ) : error && !all.length ? (
              <div className="text-center py-20 bg-white border border-stone-200">
                <p className="font-serif text-xl text-stone-900 mb-2">The catalogue is taking longer than usual to load.</p>
                <p className="text-sm text-stone-600 mb-6">Check your connection and try again, or ask for the catalogue on WhatsApp.</p>
                <div className="flex justify-center gap-3 flex-wrap">
                  <button type="button" onClick={retry} className="bg-stone-900 text-white px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer">Try again</button>
                  <a href="https://wa.me/918459495594?text=Hi!%20Please%20share%20the%202026-27%20wholesale%20catalogue." target="_blank" rel="noreferrer" className="border border-stone-900 px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold">WhatsApp us</a>
                </div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 bg-white border border-stone-200">
                <p className="font-serif text-xl text-stone-900 mb-2">Nothing matches these filters.</p>
                <p className="text-sm text-stone-600 mb-6">Try fewer filters, or tell us what you are looking for and we will check stock.</p>
                <button type="button" onClick={resetAll} className="bg-stone-900 text-white px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer">Show all products</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14">
                {products.map((product, i) => (
                  <Reveal key={product._id} delay={(i % 3) * 90}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

Collections.displayName = 'Collections';
export default Collections;
