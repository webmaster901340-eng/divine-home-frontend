// Extra, product-specific context for product pages (used by ProductDetails and scripts/seo-pages.mjs).
// Only facts already stated elsewhere on the site: series traits come from the catalogue descriptions,
// buyers and ordering from the landing pages and FAQ. Gives each page more than a one-paragraph
// description, plus links to its category page, buying guide, sibling designs and matching pieces.

const SERIES = {
  'Ellite Series': 'Ellite is our top printed-tray line: each design has a hammered metal rim in rose gold or gold and comes as a complete collection of rectangle, oval, square and round tray sets with a matching candy box, napkin weight tray, coasters and holders.',
  'Premium Series': 'The Premium Series covers our own gloss-printed designs, made as matching collections so a shop can display a full look: tray sets with candy boxes, coasters and holders in the same print.',
  'Glass Foil Series': 'Glass Foil trays carry the print under a glass foil finish, which gives the reflective, festive look buyers ask for in the wedding and Diwali season.',
  'Mangowood Series': 'Mangowood pieces are handcrafted from mango wood with natural grain and brass handles, so no two pieces look exactly the same.',
  'Leather Classic': 'Leather Classic pieces are stitched leatherette with metal trims, made for desks, living rooms and hotel rooms, in colours that can be matched across a whole set.',
  'Economic Series': 'The Economic Series covers everyday printed pieces in assorted designs, useful as counter add-ons next to our main collections.',
  Crockery: 'Our crockery collections use the same prints as our tray sets, so cups, plates and serving pieces can be sold together with the matching tray.',
  'Ceramic Candy Set Series': 'Ceramic candy and serving sets are packed to be gifted, which makes them a steady seller for festive and corporate orders.',
  'Ceramic Snack Bowl Set Series': 'Ceramic snack bowl sets are made for serving dry fruit, snacks and sweets, and are bought as festive and corporate gifts as well as for home use.',
};

// category/series -> main category landing page, a second relevant landing, and the buying guide
const ROUTES = [
  { test: (p) => p.series === 'Leather Classic' || /leather/i.test(p.title), landing: ['/leather-trays', 'Leather and leatherette tray sets'], also: ['/hotel-restaurant-serveware', 'Hotel and restaurant serveware'], guide: ['leather-serving-tray-sets-guide', 'Leather serving tray sets: buying guide'], buyers: 'home decor stores, office and stationery shops, hotels for room amenity sets, and corporate gifting buyers' },
  { test: (p) => p.series === 'Mangowood Series', landing: ['/serving-trays', 'Serving trays wholesale'], also: ['/corporate-gift-trays', 'Corporate gift trays'], guide: ['mango-wood-trays-wholesale', 'Mango wood trays wholesale guide'], buyers: 'gift shops, home decor and lifestyle stores, cafés and corporate gifting buyers' },
  { test: (p) => p.category === 'Crockery', landing: ['/crockery-wholesale', 'Crockery wholesale'], also: ['/hotel-restaurant-serveware', 'Hotel and restaurant serveware'], guide: ['best-crockery-for-restaurants-cafes-india', 'Best crockery for restaurants and cafés'], buyers: 'crockery and gift shops, home stores, cafés, restaurants and hotels' },
  { test: (p) => p.category === 'Tableware & Dining', landing: ['/crockery-wholesale', 'Crockery and tableware wholesale'], also: ['/corporate-gift-trays', 'Corporate gift sets'], guide: ['dry-fruit-tray-set-wholesale', 'Dry fruit sets and festive gifts'], buyers: 'gift shops, home stores, festive gifting and corporate buyers' },
  { test: (p) => p.category === 'Organizers & Holders', landing: ['/home-decor-wholesaler', 'Home decor wholesale'], also: ['/serving-trays', 'Serving tray sets'], guide: ['best-selling-products-for-gift-shop-india', 'Best-selling products for gift shops'], buyers: 'gift shops, home decor stores and corporate gifting buyers' },
  { test: () => true, landing: ['/serving-trays', 'Serving trays wholesale'], also: ['/corporate-gift-trays', 'Corporate gift trays'], guide: ['types-of-serving-trays-guide', 'Types of serving trays and sizes'], buyers: 'gift shops, home decor stores, distributors, hotels and corporate gifting buyers' },
];

const firstSentence = (s = '') => (s.match(/^[^.]+\./) || [s])[0].trim();

export const productContext = (p, all = []) => {
  const r = ROUTES.find((x) => x.test(p));
  const others = all.filter((x) => x.sku !== p.sku);
  const sameDesign = p.designName ? others.filter((x) => x.designName === p.designName) : [];
  const sameSeries = others.filter((x) => x.series === p.series && !sameDesign.includes(x)).slice(0, 6);
  // Sizes as written in the catalogue description ("18x12, 16x10 in"); only when the text uses inches.
  const desc = p.description || '';
  const pieces = /\bin\b/.test(desc) && !/\bcm\b/i.test(desc)
    ? (desc.match(/\d+(\.\d+)?x\d+(\.\d+)?(x\d+(\.\d+)?)?/g) || []).map((s) => `${s} in`)
    : [];
  return {
    seriesNote: SERIES[p.series] || '',
    landing: { path: r.landing[0], label: r.landing[1] },
    also: { path: r.also[0], label: r.also[1] },
    guide: { path: `/blog/${r.guide[0]}`, label: r.guide[1] },
    buyers: r.buyers,
    sizes: [...new Set(pieces)],
    sameDesign,
    sameSeries,
  };
};

export const ORDER_STEPS = [
  'Add this design to your quote basket, or send the SKU on WhatsApp to +91 84594 95594.',
  'We reply with the trade price, current stock and the minimum order, usually the same day.',
  'Compare finishes at our Karol Bagh showroom in New Delhi, or order from photos and the spec sheet.',
  'Orders are packed in corrugated cartons with bubble wrap and dispatched from New Delhi across India.',
];

export const productMetaDescription = (p) => {
  const lead = firstSentence(p.description).replace(/\s+/g, ' ');
  const tail = ' Wholesale from Divine Home India, Karol Bagh, Delhi. Trade price on request.';
  const text = lead.length + tail.length <= 158 ? lead + tail : `${lead.slice(0, 150 - 1).replace(/\s+\S*$/, '')}…`;
  return text;
};
