import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { applyHead, setJsonLd } from '../components/Seo';
import { SocialBadges } from '../components/SocialIcons';
import { LANDINGS, landingProducts, landingSchema } from '../seo/landing';
import { SITE, businessSchema } from '../seo/pages';
import { POSTS, postPath } from '../blog/posts';
import { useProducts, byPhotoFirst } from '../utils/products';
import { img, onImgError } from '../utils/img';

// Keyword landing page (/serving-trays, /leather-trays, /delhi-ncr). Content lives in src/seo/landing.js.
const LandingPage = () => {
  const { pathname } = useLocation();
  const page = LANDINGS[pathname];
  const { products: all, loading } = useProducts();
  const [openFaq, setOpenFaq] = useState(0);

  const products = useMemo(() => (page ? landingProducts(page, all).sort(byPhotoFirst) : []), [page, all]);
  const guides = useMemo(() => (page ? page.guides.map((s) => POSTS.find((p) => p.slug === s)).filter(Boolean) : []), [page]);

  useEffect(() => {
    if (!page) return undefined;
    applyHead({ path: pathname, title: page.title, description: page.description, image: `${SITE}${page.image}` });
    setJsonLd('landing-ld', [businessSchema(), ...landingSchema(pathname, page, products, SITE)]);
    return () => setJsonLd('landing-ld', null);
  }, [pathname, page, products]);

  if (!page) return null;

  return (
    <div className="bg-[#FDFBF7]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <img src={img(page.image, 1600)} onError={onImgError(page.image)} alt={page.h1} className="absolute inset-0 w-full h-full object-cover opacity-55 dhi-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-300 mb-5 dhi-rise">
            <Link to="/" className="hover:text-[#E2C58B]">Home</Link> <span aria-hidden="true">/</span> <span className="text-[#E2C58B]">{page.eyebrow}</span>
          </nav>
          <h1 className="font-serif text-[34px] leading-[1.08] sm:text-6xl max-w-3xl dhi-rise" style={{ animationDelay: '80ms' }}>{page.h1}</h1>
          <p className="mt-6 text-stone-200 text-[15px] sm:text-lg leading-relaxed max-w-2xl dhi-rise" style={{ animationDelay: '180ms' }}>{page.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3 dhi-rise" style={{ animationDelay: '280ms' }}>
            <a href="#range" className="dhi-btn bg-white text-stone-900 hover:text-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em]" style={{ '--btn-fill': '#7a5c25' }}>See the range</a>
            <a href="https://wa.me/918459495594" target="_blank" rel="noreferrer" className="border border-white/70 hover:bg-white hover:text-stone-900 transition-colors px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em]">Get trade prices</a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[['2015', 'Supplying since'], ['250+', 'Dealers across India'], ['Karol Bagh', 'Delhi showroom'], ['Pan-India', 'Dispatch']].map(([n, l]) => (
            <div key={l}><p className="font-serif text-2xl text-stone-900">{n}</p><p className="text-[11px] uppercase tracking-[0.14em] text-stone-500 mt-1">{l}</p></div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="range" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <Reveal as="h2" variant="line" className="font-serif text-3xl sm:text-[44px] leading-[1.1] text-stone-900">The 2026–27 range</Reveal>
            <Reveal variant="up" className="mt-4"><span className="dhi-rule" /></Reveal>
            <p className="text-[15px] text-stone-600 mt-4 max-w-xl">Tap <strong className="text-stone-900">+ Add to quote</strong> on every piece you want, then send one request for trade prices.</p>
          </div>
          <Link to="/collections" className="text-sm font-semibold text-stone-900 underline underline-offset-[6px] decoration-stone-400 hover:decoration-stone-900">Full catalogue</Link>
        </div>
        {loading && !products.length ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
            {Array.from({ length: 4 }).map((_, i) => (<div key={i}><div className="aspect-[4/5] dhi-shimmer" /><div className="h-4 w-4/5 mt-4 dhi-shimmer" /></div>))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14">
            {products.slice(0, 16).map((p, i) => (
              <Reveal key={p._id} delay={(i % 4) * 90}><ProductCard product={p} /></Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Content */}
      <section className="bg-white border-y border-stone-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 blog-prose" dangerouslySetInnerHTML={{ __html: page.sections }} />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-8">Frequently asked questions</h2>
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {page.faq.map(([q, ans], i) => (
            <div key={q}>
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer">
                <h3 className="font-sans text-[15px] sm:text-base font-medium text-stone-900">{q}</h3>
                <span className={`text-xl text-stone-500 transition-transform duration-500 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${openFaq === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <p className="overflow-hidden text-[15px] text-stone-600 leading-relaxed pb-0">{ans}<span className="block h-5" /></p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guides */}
      {guides.length > 0 && (
        <section className="bg-[#F4EFE7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-8">Buying guides</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {guides.map((g, i) => (
                <Link key={g.slug} to={postPath(g)} className="group block">
                  <Reveal variant="mask" delay={i * 100} className="aspect-[4/3] bg-[#E9E2D6]">
                    <div className="w-full h-full overflow-hidden"><img src={img(g.cover, 480)} onError={onImgError(g.cover)} alt={g.coverAlt} loading="lazy" className="w-full h-full object-cover" /></div>
                  </Reveal>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-stone-500 mt-4">{g.category}</p>
                  <h3 className="font-serif text-lg text-stone-900 leading-snug mt-1 dhi-link">{g.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">Get the 2026–27 trade price list</h2>
            <p className="text-stone-300 mt-2 text-[15px]">Send your shop name and city. We reply on WhatsApp, usually the same working day.</p>
          </div>
          <SocialBadges size="w-12 h-12" iconSize="w-5 h-5" />
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
