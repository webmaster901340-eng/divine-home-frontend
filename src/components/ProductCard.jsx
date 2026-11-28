import { productPath } from '../utils/slug';
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import QuickViewModal from './QuickViewModal';
import { CartContext } from '../context/CartContext';
import { img, srcSet, onImgError } from '../utils/img';

const FALLBACK = '/images/dhi/mango-wood-trays.jpg';

// Premium product tile: tall photo on a warm backdrop, second photo on hover, quiet series line,
// and a clear "Add to quote" action so buyers can collect several products and ask for one quote.
// B2B: no prices are shown anywhere.
const ProductCard = ({ product }) => {
  const [showModal, setShowModal] = useState(false);
  const [pop, setPop] = useState(false);
  const { cart, addToCart } = useContext(CartContext);
  const inBasket = cart.some((i) => i._id === product._id);

  const imgs = (product.images || []).filter(Boolean);
  const first = imgs[0] || FALLBACK;
  const second = imgs[1];
  const to = productPath(product);
  const series = product.series || product.category;
  const waText = `Hi! I'd like dealer pricing for ${product.title} (${product.sku}).`;

  const add = () => {
    addToCart(product, 1);
    setPop(true);
    setTimeout(() => setPop(false), 600);
  };

  return (
    <>
      <article className="group w-full min-w-0 flex flex-col h-full">
        <Link to={to} className="block relative aspect-[4/5] overflow-hidden bg-[#EFE9DF]">
          <img
            src={img(first, 480)}
            srcSet={srcSet(first, [480, 960])}
            sizes="(min-width: 1024px) 25vw, 50vw"
            onError={onImgError(first)}
            alt={`${product.title} by Divine Home India`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] ${second ? 'group-hover:opacity-0' : ''}`}
          />
          {second && (
            <img
              src={img(second, 480)}
              srcSet={srcSet(second, [480, 960])}
              sizes="(min-width: 1024px) 25vw, 50vw"
              onError={onImgError(second)}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-0 scale-[1.06] transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:opacity-100 group-hover:scale-100"
            />
          )}

          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#FBF9F5] text-stone-900 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1">
              {product.badge}
            </span>
          )}

          {inBasket && (
            <span className="absolute top-3 right-3 bg-stone-900 text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-1">
              In basket
            </span>
          )}

          <button
            type="button"
            onClick={(e) => { e.preventDefault(); setShowModal(true); }}
            className="hidden md:block absolute inset-x-0 bottom-0 bg-[#FBF9F5]/95 text-stone-900 text-xs font-semibold uppercase tracking-[0.14em] py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] cursor-pointer"
          >
            Quick view
          </button>
        </Link>

        <div className="pt-4 flex flex-col flex-1">
          {series && (
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-500 mb-1.5 line-clamp-1">{series}</p>
          )}
          <h3 className="font-sans text-stone-900 text-[15px] sm:text-base font-medium leading-snug line-clamp-2 min-h-[2.75em]">
            <Link to={to} className="dhi-link">
              {product.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-[13px] text-stone-500">Trade price on request</p>

          <div className="mt-auto pt-4 space-y-2">
            {inBasket ? (
              <Link
                to="/cart"
                className="flex items-center justify-center gap-2 w-full bg-stone-900 text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] py-3"
              >
                <span className={pop ? 'dhi-pop inline-block' : 'inline-block'}>✓</span>
                <span className="sm:hidden">In basket</span><span className="hidden sm:inline">In quote basket</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={add}
                className="dhi-btn w-full border border-stone-900 text-stone-900 hover:text-white transition-colors duration-500 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] py-3 cursor-pointer"
              >
                <span className="sm:hidden">+ Add to quote</span><span className="hidden sm:inline">+ Add to quote basket</span>
              </button>
            )}
            <a
              href={`https://wa.me/918459495594?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noreferrer"
              className="block text-center text-[12px] text-stone-600 hover:text-stone-900 transition-colors"
            >
              or ask on WhatsApp
            </a>
          </div>
        </div>
      </article>

      {showModal && <QuickViewModal product={product} onClose={() => setShowModal(false)} />}
    </>
  );
};

export default ProductCard;
