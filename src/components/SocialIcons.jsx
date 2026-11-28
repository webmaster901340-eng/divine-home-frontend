import React from 'react';

// Colourful brand icons (official brand colours) used in the navbar, footer and contact page.
export const IG_URL = 'https://www.instagram.com/divinehomeindia/';
export const WA_URL = 'https://wa.me/918459495594';
export const TEL_URL = 'tel:+918459495594';
export const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Divine+Home+India+Karol+Bagh+New+Delhi';

const IG_PATH = 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.22-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z';
const WA_PATH = 'M.06 24l1.69-6.16a11.87 11.87 0 0 1-1.59-5.95C.16 5.34 5.5 0 12.05 0c3.18 0 6.17 1.24 8.41 3.49a11.82 11.82 0 0 1 3.48 8.41c0 6.56-5.34 11.89-11.89 11.89-1.99 0-3.95-.5-5.69-1.45L.06 24zm6.6-3.81c1.68 1 3.28 1.59 5.39 1.59 5.45 0 9.89-4.43 9.89-9.88 0-5.46-4.42-9.89-9.88-9.89-5.45 0-9.89 4.43-9.89 9.88 0 2.23.65 3.89 1.75 5.64l-1 3.65 3.74-.99zm11.39-5.46c-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41z';
const PHONE_PATH = 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.12.37 2.33.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.27.2 2.48.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z';
const PIN_PATH = 'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z';

const IG_GRADIENT = 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)';

// Filled colour badges (white glyph on brand colour). Used in the footer / contact page.
export const SocialBadges = ({ size = 'w-10 h-10', iconSize = 'w-[18px] h-[18px]', className = '' }) => {
  const items = [
    { href: IG_URL, label: 'Instagram', path: IG_PATH, style: { background: IG_GRADIENT }, ext: true },
    { href: WA_URL, label: 'WhatsApp', path: WA_PATH, style: { background: '#25D366' }, ext: true },
    { href: TEL_URL, label: 'Call +91 84594 95594', path: PHONE_PATH, style: { background: '#1A73E8' } },
    { href: MAP_URL, label: 'Showroom on Google Maps', path: PIN_PATH, style: { background: '#EA4335' }, ext: true },
  ];
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          aria-label={it.label}
          title={it.label}
          {...(it.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
          style={it.style}
          className={`${size} rounded-full flex items-center justify-center text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md`}
        >
          <svg className={iconSize} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={it.path} /></svg>
        </a>
      ))}
    </div>
  );
};

// Coloured glyphs without a badge, for the light navbar.
export const InstagramGlyph = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <radialGradient id="dhi-ig-grad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <path d={IG_PATH} fill="url(#dhi-ig-grad)" />
  </svg>
);
export const WhatsAppGlyph = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={WA_PATH} fill="#25D366" /></svg>
);
