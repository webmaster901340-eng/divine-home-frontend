import React, { useEffect, useRef, useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { img, onImgError } from '../utils/img';
import { InstagramGlyph, WhatsAppGlyph, SocialBadges } from './SocialIcons';

const Navbar = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cart } = useContext(CartContext);
  const cartCount = cart.length;

  const closeTimerRef = useRef(null);
  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const collectionsList = [
    // ELLITE SERIES
    {
      name: 'Elegant Vector',
      series: 'Ellite Series',
      designs: '10 Designs',
      image: '/images/d2c/dhi-5001-1.jpg',
    },
    {
      name: 'Lotus Glow',
      series: 'Ellite Series',
      designs: '5 Designs',
      image: '/images/d2c/dhi-5002-1.jpg',
    },
    {
      name: 'Peachy Bloom',
      series: 'Ellite Series',
      designs: '3 Designs',
      image: '/images/d2c/dhi-5003-1.jpg',
    },
    {
      name: 'Peacock Grace',
      series: 'Ellite Series',
      designs: '3 Designs',
      image: '/images/d2c/dhi-5004-1.jpg',
    },
    {
      name: 'Ikket',
      series: 'Ellite Series',
      designs: '2 Designs',
      image: '/images/d2c/dhi-5006-1.jpg',
    },
    {
      name: 'Marble Flow',
      series: 'Ellite Series',
      designs: '2 Designs',
      image: '/images/d2c/dhi-5007-1.jpg',
    },
    // LEATHER CLASSIC SERIES
    {
      name: 'Leather Classic Black',
      series: 'Leather Classic',
      designs: '3 Designs',
      image: '/images/d2c/dhi-lc-black-1.jpg',
    },
    {
      name: 'Leather Classic Maroon',
      series: 'Leather Classic',
      designs: '1 Design',
      image: '/images/d2c/dhi-lc-maroon-1.jpg',
    },
  ];

  const seriesList = [
    "Ellite Series",
    "Premium Series",
    "Glass Foil Series",
    "Leather Classic",
    "Mangowood Series",
    "Crockery"
  ];

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current.focus(), 100);
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  // The phone tab bar's Search button opens this same search sheet.
  useEffect(() => {
    const open = () => setIsSearchOpen(true);
    window.addEventListener('dhi:open-search', open);
    return () => window.removeEventListener('dhi:open-search', open);
  }, []);

  const openMegaMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsMegaMenuOpen(true);
  };

  const closeMegaMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 150);
  };

  const keepMegaMenuOpen = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsMegaMenuOpen(true);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/collections?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-[100]">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] lg:h-24 flex items-center justify-between gap-4 relative">

        {/* MOBILE HAMBURGER & LOGO (shrink-0: the logo must never be squeezed under the menu) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Mobile Menu"
            className="lg:hidden text-stone-800 p-2 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>

          <Link to="/" className="flex flex-col shrink-0">
            <img src="/logo-header.png" alt="Divine Home India" className="h-12 sm:h-14 lg:h-16 w-auto max-w-none object-contain" />
          </Link>
        </div>

        {/* DESKTOP NAV (Optimized Spacing & Clean Hierarchy) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 min-w-0 text-[11px] xl:text-xs uppercase tracking-[0.12em] xl:tracking-widest font-medium text-stone-700">
          <Link
            to="/"
            className={`transition-colors whitespace-nowrap ${isActive('/') && location.pathname === '/' ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
          >
            Home
          </Link>

          <div
            className="relative self-stretch flex items-center"
            onMouseEnter={openMegaMenu}
            onMouseLeave={closeMegaMenu}
          >
            <Link
              to="/collections"
              onMouseEnter={openMegaMenu}
              className={`flex items-center gap-1 py-4 whitespace-nowrap transition-colors ${isActive('/collections') ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
            >
              Collections
              <span className={`text-[11px] transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`}>
                ▲
              </span>
            </Link>

            {isMegaMenuOpen && (
              <div
                onMouseEnter={keepMegaMenuOpen}
                onMouseLeave={closeMegaMenu}
                className="absolute top-full left-[-150px] w-[820px] bg-white rounded-[28px] border border-stone-200 shadow-[0_18px_50px_rgba(0,0,0,0.15)] p-6 z-[200]"
              >
                <div className="grid grid-cols-4 gap-4">
                  {collectionsList.map((item, index) => (
                    <Link
                      key={index}
                      to={`/collections?series=${encodeURIComponent(item.series)}&design=${encodeURIComponent(item.name)}`}
                      onClick={() => setIsMegaMenuOpen(false)}
                      className="group flex flex-col bg-white p-2.5 rounded-2xl border border-stone-100 hover:border-stone-300 hover:bg-stone-50 transition-all duration-300 cursor-pointer"
                    >
                      <div className="w-full h-[100px] rounded-xl overflow-hidden bg-stone-100 mb-2">
                        <img
                          src={img(item.image, 240)}
                          onError={onImgError(item.image)}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h4 className="font-serif text-stone-900 font-bold text-[12px] leading-tight group-hover:text-[#7a5c25] transition-colors line-clamp-1 mb-0.5">
                        {item.name}
                      </h4>
                      <span className="text-[9px] text-stone-400 font-sans uppercase tracking-wide mb-1">
                        {item.series}
                      </span>
                      <span className="text-[11px] text-[#7a5c25] font-sans font-semibold uppercase tracking-wide">
                        {item.designs}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-stone-200 flex justify-between items-center gap-4">
                  <span className="text-[11px] text-stone-500 font-light whitespace-nowrap">
                    B2B Wholesale showroom located in <strong className="text-stone-900 font-medium">Karol Bagh, New Delhi</strong>
                  </span>
                  <Link
                    to="/collections"
                    onClick={() => setIsMegaMenuOpen(false)}
                    className="text-stone-900 font-semibold hover:text-[#7a5c25] transition-colors uppercase tracking-wider text-[11px] flex items-center gap-1 whitespace-nowrap"
                  >
                    View All Collections →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/collections?bestsellers=true"
            className={`transition-colors whitespace-nowrap ${location.search.includes('bestsellers=true') ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
          >
            Bestsellers
          </Link>

          <Link
            to="/wholesale"
            className={`transition-colors whitespace-nowrap ${isActive('/wholesale') ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
          >
            Wholesale / Dealers
          </Link>

          <Link
            to="/blog"
            className={`transition-colors whitespace-nowrap ${location.pathname.startsWith('/blog') ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
          >
            Blog
          </Link>

          <Link
            to="/about"
            className={`transition-colors whitespace-nowrap ${isActive('/about') ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`transition-colors whitespace-nowrap ${isActive('/contact') ? 'text-[#7a5c25] font-bold' : 'hover:text-[#7a5c25]'}`}
          >
            Contact
          </Link>
        </nav>

        {/* RIGHT SIDE ICONS (Balanced Spacing) */}
        <div className="flex items-center gap-0 sm:gap-2 shrink-0">

          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/divinehomeindia/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="hidden sm:flex lg:hidden items-center justify-center w-10 h-10 rounded-full hover:bg-pink-50 transition-all duration-300"
          >
            <InstagramGlyph className="w-5 h-5" />
          </a>

          {/* SEARCH BUTTON - Visible on all screens */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open Search"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-stone-700 hover:text-[#7a5c25] hover:bg-stone-100 transition-all duration-300 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* CART ICON */}
          <Link
            to="/cart"
            aria-label="Quote basket"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-stone-700 hover:text-[#7a5c25] hover:bg-stone-100 transition-all duration-300 relative"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C5A059] text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/918459495594"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:bg-emerald-50 transition-all duration-300"
          >
            <WhatsAppGlyph className="w-[22px] h-[22px]" />
          </a>

          {/* WHOLESALE QUOTE (Optimized Vertical Padding) */}
          <Link
            to="/wholesale"
            className="bg-stone-900 hover:bg-[#7a5c25] text-white text-[11px] sm:text-xs uppercase tracking-wider font-semibold px-4 sm:px-5 py-2 sm:py-2.5 transition-colors hidden sm:inline-block lg:hidden xl:inline-block whitespace-nowrap"
          >
            Wholesale Quote
          </Link>

        </div>

      </div>

      {/* SEARCH & CATEGORY POPUP MODAL */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[400] flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative p-6 sm:p-8">
            
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-800 transition-colors cursor-pointer text-xs font-bold"
            >
              ✕
            </button>

            <h3 className="font-serif text-xl font-bold text-stone-900 mb-4">Search Wholesale Catalog</h3>

            <form onSubmit={handleSearchSubmit} className="relative mb-6">
              <svg className="absolute left-4 top-3.5 w-5 h-5 text-stone-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input 
                ref={searchInputRef}
                type="text"
                placeholder="Search ceramics, trays, vases, SKUs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-12 pr-16 py-3.5 text-xs text-stone-900 focus:outline-none focus:border-[#C5A059]"
              />
              <button 
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-3 top-2.5 text-[11px] bg-stone-200 hover:bg-stone-300 text-stone-700 px-2.5 py-1.5 rounded-md font-semibold cursor-pointer transition-colors"
              >
                ESC
              </button>
            </form>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-stone-400 font-semibold block mb-2">
                  Popular Wholesale Categories
                </span>
                <div className="flex flex-wrap gap-2">
                  {collectionsList.map((cat, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        navigate(`/collections?series=${encodeURIComponent(cat.series)}&design=${encodeURIComponent(cat.name)}`);
                        setIsSearchOpen(false);
                      }}
                      className="bg-stone-100 hover:bg-[#C5A059] hover:text-white text-stone-700 text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer font-medium flex items-center gap-1.5"
                    >
                      <span>🏷️</span> {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100">
                <span className="text-[11px] uppercase tracking-widest text-stone-400 font-semibold block mb-2">
                  Browse by Series
                </span>
                <div className="flex flex-wrap gap-2">
                  {seriesList.map((ser, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        navigate(`/collections?series=${encodeURIComponent(ser)}`);
                        setIsSearchOpen(false);
                      }}
                      className="bg-amber-50 hover:bg-[#C5A059] hover:text-white text-amber-900 text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer font-medium flex items-center gap-1.5"
                    >
                      <span>✨</span> {ser}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[300] flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-80 max-w-[85vw] bg-[#FDFBF7] h-full shadow-2xl z-10 flex flex-col p-6 overflow-y-auto">
            <div className="flex justify-between items-center pb-6 border-b border-stone-200">
              <div>
                <span className="font-serif text-lg font-bold tracking-[0.15em] text-stone-900 uppercase block">Divine Home</span>
                <span className="text-xs uppercase tracking-[0.2em] text-[#7a5c25] font-semibold">B2B Trade Showroom</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="w-9 h-9 rounded-full bg-stone-200/80 hover:bg-stone-300 flex items-center justify-center text-stone-800 transition-colors cursor-pointer">✕</button>
            </div>
            <div className="flex flex-col space-y-3 pt-6 text-xs uppercase tracking-widest font-semibold text-stone-800">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>Home</span><span>&rarr;</span></Link>
              <Link to="/collections" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>All Collections</span><span>&rarr;</span></Link>
              <Link to="/collections?new=true" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>New Arrivals</span><span>&rarr;</span></Link>
              <Link to="/collections?bestsellers=true" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>Bestsellers</span><span>&rarr;</span></Link>
              <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>Quote Basket{cartCount > 0 ? ` (${cartCount})` : ''}</span><span>&rarr;</span></Link>
              <Link to="/wholesale" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>Wholesale / Dealers</span><span>&rarr;</span></Link>
              <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>Blog &amp; Guides</span><span>&rarr;</span></Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>About</span><span>&rarr;</span></Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="py-3 px-4 rounded-xl transition-colors flex items-center justify-between hover:bg-stone-100"><span>Contact</span><span>&rarr;</span></Link>
            </div>
            <div className="mt-auto pt-6 border-t border-stone-200 text-stone-500 text-[11px] space-y-2">
              <p className="font-medium text-stone-900">Karol Bagh Trade Desk, New Delhi</p>
              <p>Mon - Sat: 10:30 AM - 8:00 PM</p>
              <SocialBadges className="pt-2" />
              <a href="https://wa.me/918459495594" target="_blank" rel="noreferrer" className="block mt-3 bg-emerald-600 text-white text-center py-3 rounded-xl font-medium uppercase tracking-wider text-xs shadow-sm">💬 WhatsApp Trade Support</a>
            </div>
          </div>
        </div>
      )}

    </header>
  );
};

Navbar.displayName = 'Navbar';
export default Navbar;