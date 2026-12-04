import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

// Floating reminder that appears once a buyer has added products to the quote basket.
// Phone: slim bar along the bottom edge. Desktop: a pill in the bottom-left corner.
const QuoteBar = () => {
  const { cart } = useContext(CartContext);
  const { pathname } = useLocation();
  const count = cart.length;
  const prev = useRef(count);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (count > prev.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 600);
      prev.current = count;
      return () => clearTimeout(t);
    }
    prev.current = count;
    return undefined;
  }, [count]);

  if (!count || pathname === '/cart' || pathname.startsWith('/admin')) return null;

  return (
    // Phones/tablets show the count on the tab bar's Quote tab instead.
    <div className="hidden lg:block fixed z-[90] left-6 bottom-6 dhi-slide-up" role="status">
      <Link
        to="/cart"
        className="flex items-center justify-between gap-5 bg-stone-900 text-white px-5 py-3.5 sm:py-3 sm:pl-5 sm:pr-3 shadow-[0_12px_40px_rgba(0,0,0,.25)] hover:bg-[#2a221c] transition-colors"
      >
        <span className="flex items-center gap-3 text-sm">
          <span className={`inline-flex items-center justify-center min-w-7 h-7 px-2 rounded-full bg-[#C5A059] text-stone-900 text-xs font-bold ${bump ? 'dhi-pop' : ''}`}>
            {count}
          </span>
          <span>{count === 1 ? 'product' : 'products'} in your quote basket</span>
        </span>
        <span className="text-[11px] uppercase tracking-[0.16em] font-semibold sm:bg-white sm:text-stone-900 sm:px-4 sm:py-2">
          Request quote →
        </span>
      </Link>
    </div>
  );
};

export default QuoteBar;
