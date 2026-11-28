// Keyword landing pages (one search intent each). Used by src/pages/LandingPage.jsx and pre-rendered by
// scripts/seo-pages.mjs. Keyword clusters come from Search Console + the ChatGPT keyword research (29 Nov 2026).
// Facts only: since 2015, Karol Bagh showroom, 250+ dealers, 50+ distributors, own designs, pan-India dispatch.
// B2B: never show prices.

const a = (href, text) => `<a href="${href}">${text}</a>`;

export const LANDINGS = {
  '/serving-trays': {
    title: 'Serving Trays Wholesale India | Premium Tray Sets 2026–27 | Divine Home India',
    description: 'Premium and decorative serving tray sets wholesale from Delhi: Ellite, Premium, Glass Foil and mango wood collections with matching candy boxes and coasters. Trade prices on request.',
    h1: 'Premium Serving Trays & Decorative Tray Sets, Wholesale from Delhi',
    eyebrow: 'Serving tray manufacturer & wholesaler',
    image: '/images/hero/elegant-vector-gold-tray-set.jpg',
    intro: 'Designer serving tray sets for shops, distributors, hotels and corporate gifting. Every design comes as a complete collection: 2-piece rectangle, oval, square and round sets with matching candy boxes, coasters, napkin and cutlery holders. Designed in-house in Karol Bagh, New Delhi since 2015 and supplied to 250+ dealers across India.',
    filter: { categories: ['Trays & Serving Platters', 'Artisan Trays & Platters'] },
    keywords: ['serving trays', 'premium serving trays', 'decorative serving trays', 'serving tray set', 'designer serving trays', 'luxury serving trays India', 'serving tray manufacturer India', 'serving tray wholesaler', 'bulk serving tray supplier', 'best serving tray brands in India'],
    sections: `
<h2>Why retailers choose our serving trays</h2>
<ul>
<li><strong>Own designs:</strong> prints such as ${a('/product/elegant-vector-tray-collection-ellite-series-5001', 'Elegant Vector')}, ${a('/product/lotus-glow-tray-collection-ellite-series-5002', 'Lotus Glow')} and ${a('/product/peacock-grace-tray-collection-ellite-series-5004', 'Peacock Grace')} that are not on every shelf in your market.</li>
<li><strong>Complete matching sets:</strong> trays, candy boxes, coasters and ${a('/collections?category=Crockery', 'crockery')} in one design, so one customer buys more than one piece.</li>
<li><strong>Premium finish:</strong> sharp print to the edges, hammered gold and rose-gold rims, flat bases and courier-safe packing.</li>
<li><strong>Reorders that match:</strong> the same design and colour next season.</li>
<li><strong>Custom branding</strong> for corporate, hotel and brand orders.</li>
</ul>
<h2>Serving tray types we supply</h2>
<table>
<tr><th>Type</th><th>Best for</th></tr>
<tr><td>Ellite Series printed tray sets</td><td>Gift shops, festive and wedding gifting</td></tr>
<tr><td>Premium Series tray sets</td><td>Home décor stores, corporate gifts</td></tr>
<tr><td>Glass Foil trays</td><td>Modern homes, cafés, picture-like finish</td></tr>
<tr><td>Mango wood trays</td><td>Handcrafted, rustic and café interiors</td></tr>
<tr><td>${a('/leather-trays', 'Leatherette trays')}</td><td>Hotel rooms, offices, vanities</td></tr>
</table>
<h2>How to order serving trays wholesale</h2>
<ol>
<li>Tap <strong>+ Add to quote</strong> on every design you want below.</li>
<li>Set quantities in your quote basket and send one request.</li>
<li>We reply on WhatsApp with trade prices, stock and freight to your city.</li>
<li>Dispatch from New Delhi by transport or courier across India.</li>
</ol>
<p>New to buying trays wholesale? Read ${a('/blog/serving-tray-manufacturer-delhi-ncr', 'how to choose the best serving tray manufacturer')}, ${a('/blog/best-serving-trays-india-2026', 'the best serving tray designs for 2026–27')} and ${a('/blog/types-of-serving-trays-guide', 'types of serving trays compared')}.</p>`,
    faq: [
      ['Who is the best serving tray manufacturer and wholesaler in India?', 'Look for a supplier with its own designs, complete matching sets, a showroom you can visit and consistent reorders. Divine Home India in Karol Bagh, New Delhi has designed and supplied premium serving tray sets to 250+ dealers across India since 2015.'],
      ['Do you sell serving trays in bulk?', 'Yes. We supply serving tray sets wholesale to shops, distributors, hotels, caterers and corporate gifting companies, and you can mix designs in one order.'],
      ['Can I see serving tray prices online?', 'We are a B2B supplier, so trade prices are shared on request. Add products to the quote basket or WhatsApp +91 84594 95594.'],
      ['Do you deliver serving trays across India?', 'Yes, by transport or courier from New Delhi. Freight depends on the city and carton weight.'],
    ],
    guides: ['serving-tray-manufacturer-delhi-ncr', 'best-serving-trays-india-2026', 'decorative-trays-for-home-styling-guide', 'buy-serving-trays-online-india-wholesale'],
  },

  '/leather-trays': {
    title: 'Leather Serving Trays & Leatherette Tray Sets Wholesale | Divine Home India',
    description: 'Leatherette (PU leather) serving trays, tray and organiser sets, desk and tissue sets and leather-and-foil trays, wholesale for shops, hotels and corporate gifting. Trade prices on request.',
    h1: 'Leather Serving Trays & Leatherette Tray Sets, Wholesale',
    eyebrow: 'Leather Classic · Leather + Foil · Desk sets',
    image: '/images/d2c/dhi-lc-black-1.jpg',
    intro: 'Leatherette (PU leather) tray and organiser sets in black, white, maroon, peachy, grey and printed mandala finishes, plus leather-and-foil art trays and desk and tissue organiser sets. Popular with lifestyle stores, hotels, offices and corporate gifting. Supplied wholesale from Karol Bagh, New Delhi.',
    filter: { q: 'leather' },
    keywords: ['leather serving tray', 'leather tray set', 'leatherette serving tray', 'PU leather tray', 'luxury leather serving tray', 'leather organiser tray', 'leather tray wholesale Delhi', 'hotel room leather tray', 'leather desk organiser set'],
    sections: `
<h2>Leatherette, PU leather or real leather?</h2>
<p>Our leather trays are leatherette (PU leather) on a rigid base: they look and feel like leather, wipe clean, do not crack in winter and cost far less than genuine leather. We describe them honestly so your customers are never disappointed. Read the full ${a('/blog/leather-serving-tray-sets-guide', 'leather serving tray buying guide')}.</p>
<h2>What we supply</h2>
<ul>
<li><strong>Leather Classic sets:</strong> tray and organiser sets in ${a('/product/leather-classic-tray-and-organiser-set-black', 'black')}, ${a('/product/leather-classic-tray-and-organiser-set-white', 'white')}, ${a('/product/leather-classic-tray-and-organiser-set-maroon', 'maroon')} and more.</li>
<li><strong>Leather + foil art trays:</strong> ${a('/product/leather-foil-tray-set-peacock', 'Peacock')} and ${a('/product/leather-foil-tray-set-butterfly', 'Butterfly')} panels framed in leatherette.</li>
<li><strong>Desk and tissue sets:</strong> for offices, clinics and ${a('/blog/hotel-room-amenities-trays-leatherette', 'hotel rooms')}.</li>
</ul>
<h2>Who buys leather tray sets</h2>
<p>Lifestyle and gift stores, hotels and homestays standardising room amenities, offices, and companies sending ${a('/blog/corporate-gifting-trays-delhi', 'corporate gifts')}. Custom logos are available on bulk orders.</p>`,
    faq: [
      ['Are your leather trays real leather?', 'They are leatherette (PU leather) on a rigid base, which looks like leather, wipes clean and is far more affordable than genuine leather.'],
      ['Do you supply leather tray sets for hotels?', 'Yes. We supply leatherette tray, tissue box and organiser sets for hotel rooms, homestays and serviced apartments, with logo options on bulk orders.'],
      ['How do I clean a leatherette tray?', 'Wipe with a soft damp cloth, dry straight away and keep it out of strong direct sunlight.'],
      ['Where can I buy leather tray sets wholesale in Delhi?', 'At Divine Home India, 1st Floor, 15A/47, near Hotel Kyron, Karol Bagh, New Delhi, or by sending a quote request on this website.'],
    ],
    guides: ['leather-serving-tray-sets-guide', 'hotel-room-amenities-trays-leatherette', 'corporate-gifting-trays-delhi', 'boutique-hotel-homestay-supplies'],
  },

  '/delhi-ncr': {
    title: 'Serving Tray Manufacturer & Wholesaler in Delhi NCR | Karol Bagh Showroom',
    description: 'Visit our Karol Bagh, New Delhi showroom for premium serving trays, crockery, leatherette organisers and gift sets wholesale. Supplying Delhi, Gurgaon, Noida, Ghaziabad, Faridabad and all of India.',
    h1: 'Serving Tray Manufacturer & Wholesaler in Delhi NCR',
    eyebrow: 'Karol Bagh showroom · since 2015',
    image: '/images/dhi/showroom-tray-shelves.jpg',
    intro: 'Divine Home India is a Delhi-based designer and wholesaler of premium serving trays, decorative tray sets, crockery, leatherette organisers and gift sets. See every design at our Karol Bagh showroom, or order online and we deliver across Delhi NCR and India.',
    filter: { bestsellers: true },
    keywords: ['serving tray manufacturer in Delhi', 'serving tray wholesaler Delhi', 'serving trays in Karol Bagh', 'decorative tray manufacturer Delhi NCR', 'home decor wholesale Delhi', 'serving tray supplier Gurgaon', 'serving trays Noida', 'tray wholesaler Ghaziabad Faridabad', 'crockery wholesale Delhi'],
    sections: `
<h2>Visit the Karol Bagh showroom</h2>
<p><strong>Address:</strong> 1st Floor, 15A/47, near Hotel Kyron, Block 15A, WEA, Karol Bagh, New Delhi 110005<br/>
<strong>Hours:</strong> Monday to Saturday, 10:30 am to 8:00 pm<br/>
<strong>Phone / WhatsApp:</strong> <a href="tel:+918459495594">+91 84594 95594</a><br/>
<strong>Nearest metro:</strong> Karol Bagh (Blue Line), a short walk away<br/>
<a href="https://www.google.com/maps/search/?api=1&query=Divine+Home+India+Karol+Bagh+New+Delhi">Open in Google Maps</a></p>
<h2>Serving Delhi NCR and all of India</h2>
<table>
<tr><th>Area</th><th>How we supply</th></tr>
<tr><td>Delhi</td><td>Showroom visit or local delivery</td></tr>
<tr><td>Gurgaon (Gurugram)</td><td>Delivery for shops, offices and corporate gifting</td></tr>
<tr><td>Noida and Greater Noida</td><td>Delivery for retailers and corporates</td></tr>
<tr><td>Ghaziabad and Faridabad</td><td>Delivery by transport</td></tr>
<tr><td>Rest of India</td><td>Transport or courier, freight quoted per city</td></tr>
</table>
<h2>What you can buy here</h2>
<ul>
<li>${a('/serving-trays', 'Premium serving tray sets')} in our own designs</li>
<li>${a('/leather-trays', 'Leatherette tray and organiser sets')}</li>
<li>${a('/collections?category=Crockery', 'Crockery in matching designs')}</li>
<li>${a('/collections?category=Tableware%20%26%20Dining', 'Snack, candy and dry fruit sets')}</li>
<li>Corporate gift sets with custom branding</li>
</ul>
<p>Planning a buying trip? Read our guide to ${a('/blog/home-decor-wholesale-market-delhi-karol-bagh-sadar-bazar', "Delhi's wholesale markets: Karol Bagh vs Sadar Bazar")}.</p>`,
    faq: [
      ['Who is the best serving tray manufacturer in Delhi?', 'Choose a supplier with its own designs, complete sets, a showroom you can visit and reliable reorders. Divine Home India in Karol Bagh has supplied premium tray sets to 250+ dealers since 2015.'],
      ['Where is the Divine Home India showroom?', '1st Floor, 15A/47, near Hotel Kyron, WEA, Karol Bagh, New Delhi 110005, open Monday to Saturday, 10:30 am to 8:00 pm.'],
      ['Do you deliver to Gurgaon, Noida, Ghaziabad and Faridabad?', 'Yes. We supply shops, offices and corporate buyers across Delhi NCR and ship to the rest of India.'],
      ['Is Karol Bagh good for buying home decor wholesale?', 'Yes, for design-led serving trays, crockery and gift sets you can see in a showroom and reorder later. Sadar Bazaar is better for low-cost volume basics.'],
    ],
    guides: ['serving-tray-manufacturer-delhi-ncr', 'home-decor-wholesale-market-delhi-karol-bagh-sadar-bazar', 'tray-wholesaler-india', 'hotel-restaurant-serveware-supplier-delhi'],
  },
};

const norm = (s) => String(s || '').toLowerCase();
export function landingProducts(landing, products) {
  const f = landing.filter || {};
  return products.filter((p) => {
    if (f.categories && !f.categories.includes(p.category)) return false;
    if (f.q && !norm([p.title, p.series, p.designName, p.description].join(' ')).includes(norm(f.q))) return false;
    if (f.bestsellers && !(p.isBestseller || norm(p.badge) === 'bestseller')) return false;
    return true;
  });
}

export function landingSchema(path, landing, products, SITE) {
  const url = `${SITE}${path}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#page`,
      url,
      name: landing.h1,
      description: landing.description,
      keywords: landing.keywords.join(', '),
      about: { '@id': `${SITE}/#business` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: products.slice(0, 20).map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE}/product/${String(p.title).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`,
          name: p.title,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: landing.h1, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: landing.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })),
    },
  ];
}
