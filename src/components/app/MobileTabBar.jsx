import React, { useContext, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { openSearch } from '../../utils/appMode';

// App-style bottom navigation for phones and small tablets (hidden from lg up, and in /admin).
// The five things a dealer does on a phone: look, browse, find, shortlist, ask.
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const ICONS = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>,
  shop: <><rect x="3" y="3" width="7.5" height="7.5" rx="1" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  quote: <><path d="M5 7h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 7Z" /><path d="M9 7V5.5a3 3 0 0 1 6 0V7" /></>,
  chat: <><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z" /><path d="M9 10h6M9 13.5h4" /></>,
};

const tab = 'relative flex-1 flex flex-col items-center justify-center gap-1 pt-2.5 pb-2 text-[10px] font-semibold tracking-wide transition-colors';
const Dot = () => <i className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-[#7a5c25]" />;

const MobileTabBar = () => {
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

  if (pathname.startsWith('/admin')) return null;

  const on = {
    home: pathname === '/',
    shop: pathname.startsWith('/collections') || pathname.startsWith('/product/'),
    quote: pathname === '/cart',
  };
  const c = (k) => `${tab} ${on[k] ? 'text-[#7a5c25]' : 'text-stone-500'}`;

  return (
    <nav
      aria-label="App navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-[95] bg-[#FDFBF7]/95 backdrop-blur-md border-t border-stone-200"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex max-w-xl mx-auto">
        <NavLink to="/" end className={c('home')}>
          {on.home && <Dot />}<Icon d={ICONS.home} /><span>Home</span>
        </NavLink>
        <NavLink to="/collections" className={c('shop')}>
          {on.shop && <Dot />}<Icon d={ICONS.shop} /><span>Catalogue</span>
        </NavLink>
        <button type="button" onClick={openSearch} className={`${tab} text-stone-500`}>
          <Icon d={ICONS.search} /><span>Search</span>
        </button>
        <NavLink to="/cart" className={c('quote')}>
          {on.quote && <Dot />}
          <span className="relative">
            <Icon d={ICONS.quote} />
            {count > 0 && (
              <span className={`absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C5A059] text-stone-900 text-[10px] font-bold flex items-center justify-center ${bump ? 'dhi-pop' : ''}`}>
                {count}
              </span>
            )}
          </span>
          <span>Quote</span>
        </NavLink>
        <a
          href="https://wa.me/918459495594?text=Hi%20Divine%20Home%2C%20I%20want%20trade%20prices%20and%20stock."
          target="_blank"
          rel="noreferrer"
          className={`${tab} text-emerald-700`}
        >
          <Icon d={ICONS.chat} /><span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};

export default MobileTabBar;
