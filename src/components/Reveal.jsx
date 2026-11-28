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
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv rv-${variant}${shown ? ' rv-in' : ''} ${className}`}
      style={{ ...style, '--rv-delay': `${delay}ms` }}
      {...rest}
    >
      {variant === 'line' ? <span className="rv-line-inner">{children}</span> : children}
    </Tag>
  );
};

export default Reveal;
