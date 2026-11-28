import React, { useEffect, useRef, useState } from 'react';

// Scroll reveal used across the site. Variants (CSS in index.css):
//   "up"    soft rise + fade (default)
//   "mask"  image curtain: the photo is uncovered bottom-to-top while it settles from a slight zoom
//   "line"  a heading slides up from behind an invisible line
// Fails safe: no IntersectionObserver, reduced motion or a 2.5s timeout all show the content.
const Reveal = ({ children, as: Tag = 'div', variant = 'up', delay = 0, className = '', style, ...rest }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    // Safety net: whatever happens with the observer, anything on or above the screen is shown.
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > -window.innerHeight * 4) { setShown(true); io.disconnect(); window.removeEventListener('scroll', onScroll); }
    };
    let t = null;
    const onScroll = () => { clearTimeout(t); t = setTimeout(check, 1200); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const first = setTimeout(check, 2500);
    return () => { io.disconnect(); clearTimeout(first); clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv rv-${variant}${shown ? ' rv-in' : ''} ${className}`}
      style={{ ...style, '--rv-delay': `${delay}ms` }}
      {...rest}
    >
      {variant === 'line' && <span className="rv-line-inner">{children}</span>}
      {/* The clip goes on an inner layer: IntersectionObserver ignores fully clipped elements,
          so clipping the observed element itself meant the curtain never opened. */}
      {variant === 'mask' && <div className="rv-mask-inner">{children}</div>}
      {variant !== 'line' && variant !== 'mask' && children}
    </Tag>
  );
};

export default Reveal;
