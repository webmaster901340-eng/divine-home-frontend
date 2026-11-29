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

  '/corporate-gift-trays': {
    title: 'Corporate Gift Trays & Gift Sets in Bulk | Custom Logo | Divine Home India',
    description: 'Premium serving tray sets, crockery, dry fruit and snack sets and leatherette desk sets for corporate gifting in bulk, with custom logo branding. Delhi NCR and pan-India delivery.',
    h1: 'Corporate Gift Trays & Premium Gift Sets in Bulk',
    eyebrow: 'Corporate gifting · custom branding',
    image: '/images/dhi/gift-hamper.jpg',
    intro: 'Premium tray sets, crockery, dry fruit and snack sets and leatherette desk organisers that people actually keep and use. Supplied in bulk to companies, gifting agencies and event planners for Diwali, New Year, client and employee gifts, with custom logo branding on bulk orders. Designed in Karol Bagh, New Delhi since 2015.',
    filter: { categories: ['Trays & Serving Platters', 'Tableware & Dining', 'Organizers & Holders'] },
    keywords: ['corporate gift trays', 'corporate gifting trays Delhi', 'corporate gift sets bulk', 'Diwali corporate gifts', 'premium corporate gifts India', 'custom logo serving tray', 'employee gifts bulk', 'client gifts Delhi NCR', 'dry fruit tray corporate gift', 'corporate gifting supplier Delhi'],
    sections: `
<h2>Why companies choose tray sets for gifting</h2>
<ul>
<li><strong>Used every day:</strong> a serving tray set or desk organiser stays on display at home or in the office, so your brand is seen for years, not days.</li>
<li><strong>Premium without being flashy:</strong> hammered gold rims, sharp prints and leatherette finishes that look right for senior clients.</li>
<li><strong>Works for every budget band:</strong> single trays, two-piece sets, full collections with candy boxes and coasters, or ${a('/collections?category=Tableware%20%26%20Dining', 'dry fruit and snack sets')}.</li>
<li><strong>Your logo, done neatly:</strong> custom branding on the product or packaging for bulk orders.</li>
<li><strong>Gift-ready packing</strong> and dispatch to multiple addresses on request.</li>
</ul>
<h2>Popular corporate gift choices</h2>
<table>
<tr><th>Gift</th><th>Best for</th></tr>
<tr><td>${a('/serving-trays', 'Premium serving tray sets')}</td><td>Diwali and New Year gifts for clients and partners</td></tr>
<tr><td>${a('/leather-trays', 'Leatherette desk and tissue sets')}</td><td>Employee gifts, office and onboarding kits</td></tr>
<tr><td>Dry fruit and candy sets with tray</td><td>Festive gifting, weddings and events</td></tr>
<tr><td>${a('/crockery-wholesale', 'Matching crockery collections')}</td><td>Senior clients and premium hampers</td></tr>
</table>
<h2>How corporate orders work</h2>
<ol>
<li>Add the designs you like to your quote basket, or WhatsApp us your budget per gift and quantity.</li>
<li>We share options, trade prices, branding mock-ups and timelines.</li>
<li>Approve a sample, then we produce, pack and dispatch.</li>
<li>Delivery across Delhi NCR, or by transport and courier across India.</li>
</ol>
<p><strong>Plan festive orders early.</strong> Diwali and New Year stock and branding slots fill up fast, so start four to six weeks ahead. Read our guide to ${a('/blog/corporate-gifting-trays-delhi', 'corporate gifting trays in Delhi')} and ${a('/blog/christmas-new-year-gift-items-wholesale', 'Christmas and New Year gift items wholesale')}.</p>`,
    faq: [
      ['What are good premium corporate gifts in India?', 'Gifts people use every day work best: serving tray sets, crockery, dry fruit sets and leatherette desk organisers. They look premium, last for years and keep your brand in view.'],
      ['Can you add our company logo to the gifts?', 'Yes. We offer custom logo branding on the product or packaging for bulk corporate orders. Share your logo and quantity for a mock-up.'],
      ['How early should we order Diwali corporate gifts?', 'Four to six weeks before the dispatch date is safest, especially if you need custom branding or delivery to multiple addresses.'],
      ['Do you deliver corporate gifts outside Delhi?', 'Yes. We deliver across Delhi NCR and dispatch by transport or courier to the rest of India.'],
      ['Can we see samples first?', 'Yes. Visit our Karol Bagh showroom in New Delhi or ask for a sample before confirming a bulk order.'],
    ],
    guides: ['corporate-gifting-trays-delhi', 'christmas-new-year-gift-items-wholesale', 'dry-fruit-tray-set-wholesale', 'custom-branded-trays-private-label'],
  },

  '/hotel-restaurant-serveware': {
    title: 'Hotel & Restaurant Serveware Supplier | Trays, Crockery, Room Sets | Divine Home',
    description: 'Serveware for hotels, restaurants, cafés, banquets and homestays: serving trays, platters, crockery and leatherette room amenity sets, supplied in bulk from New Delhi across India.',
    h1: 'Hotel & Restaurant Serveware Supplier: Trays, Crockery and Room Amenity Sets',
    eyebrow: 'HoReCa supply · hotels, cafés, banquets',
    image: '/images/hero/revolving-snack-set-gold.jpg',
    intro: 'Serving trays, platters, crockery, snack sets and leatherette room amenity sets for hotels, restaurants, cafés, banquets, caterers and homestays. One supplier for front-of-house and in-room pieces, in matching designs, with reorders that match next season. Supplied in bulk from Karol Bagh, New Delhi since 2015.',
    filter: { categories: ['Trays & Serving Platters', 'Crockery', 'Tableware & Dining', 'Organizers & Holders'] },
    keywords: ['hotel serveware supplier', 'restaurant serveware India', 'hotel amenities trays', 'hotel room tray set', 'banquet serving trays', 'cafe serving platters', 'horeca supplier Delhi', 'hotel crockery supplier Delhi', 'catering serveware wholesale', 'homestay supplies'],
    sections: `
<h2>What we supply to hotels and restaurants</h2>
<table>
<tr><th>Area</th><th>Products</th></tr>
<tr><td>Hotel rooms and suites</td><td>${a('/leather-trays', 'Leatherette tray, tissue box and organiser sets')}, welcome trays</td></tr>
<tr><td>Restaurants and cafés</td><td>Serving trays and platters, snack and dessert sets</td></tr>
<tr><td>Banquets and catering</td><td>Display trays, revolving snack sets, dry fruit and candy sets</td></tr>
<tr><td>Lobby and reception</td><td>Decorative trays, ${a('/crockery-wholesale', 'tea and coffee crockery')}</td></tr>
</table>
<h2>Why hospitality buyers work with us</h2>
<ul>
<li><strong>Matching designs</strong> across trays, crockery and room sets, so every touchpoint looks consistent.</li>
<li><strong>Reorders that match</strong> the same design and colour when you replace breakages or open a new property.</li>
<li><strong>Easy-care finishes:</strong> wipe-clean leatherette and sealed printed trays.</li>
<li><strong>Logo options</strong> on bulk room amenity orders.</li>
<li><strong>Pan-India dispatch</strong> from New Delhi.</li>
</ul>
<h2>How to order</h2>
<ol>
<li>Add products to your quote basket, or WhatsApp us your property type, room count and list.</li>
<li>We reply with trade prices, stock and freight to your city.</li>
<li>Visit the Karol Bagh showroom or get samples before a full order.</li>
</ol>
<p>Read more: ${a('/blog/hotel-restaurant-serveware-supplier-delhi', 'how to choose a hotel and restaurant serveware supplier in Delhi')}, ${a('/blog/hotel-room-amenities-trays-leatherette', 'hotel room amenity trays')} and ${a('/blog/boutique-hotel-homestay-supplies', 'boutique hotel and homestay supplies')}.</p>`,
    faq: [
      ['Do you supply serveware to hotels and restaurants?', 'Yes. We supply serving trays, platters, crockery, snack sets and leatherette room amenity sets to hotels, restaurants, cafés, banquets, caterers and homestays across India.'],
      ['Can you supply matching room amenity sets for a whole hotel?', 'Yes. Leatherette tray, tissue box and organiser sets are available in several colours, with logo options on bulk orders and matching reorders later.'],
      ['Do you deliver outside Delhi NCR?', 'Yes, by transport or courier from New Delhi to any city in India. Freight is quoted per city and carton weight.'],
      ['How do I get hotel trade prices?', 'Add products to the quote basket on this website or WhatsApp +91 84594 95594 with your list and quantities.'],
    ],
    guides: ['hotel-restaurant-serveware-supplier-delhi', 'hotel-room-amenities-trays-leatherette', 'boutique-hotel-homestay-supplies', 'cafe-serveware-trays-platters'],
  },

  '/home-decor-wholesaler': {
    title: 'Home Decor Wholesaler in India | Premium Trays, Crockery & Gift Sets for Retailers',
    description: 'Premium home decor wholesale for gift shops, home stores and distributors: serving tray sets, crockery, leatherette organisers and gift sets in our own designs. 250+ dealers since 2015.',
    h1: 'Premium Home Decor Wholesaler for Retailers and Distributors',
    eyebrow: 'Home decor wholesale · since 2015',
    image: '/images/dhi/printed-tray-set.jpg',
    intro: 'Divine Home India designs and supplies premium home decor to gift shops, home stores, lifestyle boutiques and distributors across India: serving tray sets, crockery, leatherette organisers, snack and dry fruit sets and festive gift sets. Our own designs, complete matching collections and reorders that match, from Karol Bagh, New Delhi. 250+ dealers and 50+ distributors work with us.',
    filter: { bestsellers: true },
    keywords: ['home decor wholesaler', 'home decor wholesale supplier India', 'home decor products for retailers', 'home decor distributor', 'premium home decor wholesale', 'gift shop wholesale supplier', 'home decor dealer', 'home decor wholesale Delhi', 'home decor importer India'],
    sections: `
<h2>What we supply to retailers</h2>
<ul>
<li>${a('/serving-trays', 'Premium serving tray sets')} in Ellite, Premium, Glass Foil and mango wood collections</li>
<li>${a('/crockery-wholesale', 'Crockery')} in designs that match the trays</li>
<li>${a('/leather-trays', 'Leatherette tray, desk and tissue organiser sets')}</li>
<li>Snack, candy and dry fruit sets for festive and wedding gifting</li>
<li>${a('/corporate-gift-trays', 'Corporate gift sets')} with custom branding</li>
</ul>
<h2>Why dealers stock Divine Home</h2>
<ul>
<li><strong>Designs that are not on every shelf:</strong> created in-house, so you are not competing on price with the shop next door.</li>
<li><strong>Collections, not single pieces:</strong> one customer buys the tray, the candy box and the coasters.</li>
<li><strong>Premium finish and packing</strong> that holds up in transport and on display.</li>
<li><strong>Matching reorders</strong> season after season.</li>
<li><strong>Support for your shop:</strong> product photos for your WhatsApp and Instagram, and display ideas.</li>
</ul>
<h2>Become a dealer</h2>
<ol>
<li>Browse the range below and add designs to your quote basket.</li>
<li>Send one request; we reply on WhatsApp with trade prices and stock.</li>
<li>Visit the Karol Bagh showroom or order remotely; we dispatch across India.</li>
</ol>
<p>See ${a('/wholesale', 'dealer and distributor terms')}, or read ${a('/blog/tray-wholesaler-india', 'how to choose a tray wholesaler in India')} and ${a('/blog/home-decor-importer-china-india', 'buying from an importer vs direct')}.</p>`,
    faq: [
      ['Who is a good home decor wholesaler in India?', 'Look for a supplier with its own designs, complete matching collections, a showroom you can visit and reliable reorders. Divine Home India in Karol Bagh, New Delhi has supplied 250+ dealers since 2015.'],
      ['Do you sell to small shops?', 'Yes. We work with gift shops, home stores and boutiques as well as distributors. Send your list through the quote basket and we will share trade terms.'],
      ['Can I become a Divine Home India dealer?', 'Yes. Send a quote request or WhatsApp +91 84594 95594 with your shop name and city, and our team will share dealer terms.'],
      ['Do you ship home decor wholesale across India?', 'Yes, by transport or courier from New Delhi. Freight depends on city and carton weight.'],
    ],
    guides: ['tray-wholesaler-india', 'home-decor-wholesale-market-delhi-karol-bagh-sadar-bazar', 'home-decor-importer-china-india', 'best-premium-serveware-brands-india'],
  },

  '/crockery-wholesale': {
    title: 'Premium Crockery Wholesale in Delhi | Ceramic Crockery Sets for Retailers',
    description: 'Premium ceramic crockery collections wholesale from Delhi: designs that match our serving trays, plus mug, snack and candy sets. For gift shops, home stores, hotels and corporate gifting.',
    h1: 'Premium Crockery Wholesale: Ceramic Crockery Sets That Match Our Trays',
    eyebrow: 'Ceramic crockery · wholesale',
    image: '/images/hero/elegant-vector-crockery-set.jpg',
    intro: 'Ceramic crockery collections in the same prints as our best-selling serving trays, Elegant Vector, Lotus Glow, Peachy Bloom and Peacock Grace, plus mug, snack bowl and candy sets. Built for gift shops, home stores, hotels and corporate gifting that want a coordinated look. Supplied wholesale from Karol Bagh, New Delhi.',
    filter: { categories: ['Crockery', 'Tableware & Dining'] },
    keywords: ['crockery wholesale Delhi', 'premium crockery wholesale', 'ceramic crockery sets wholesale', 'crockery supplier for shops', 'crockery wholesaler India', 'designer crockery sets', 'crockery for gifting bulk', 'hotel crockery wholesale'],
    sections: `
<h2>Crockery that sells with the tray</h2>
<p>Most crockery is sold on its own. Ours is designed to sit with a matching ${a('/serving-trays', 'serving tray set')}, so a customer who loves a print buys the tray, the cups and the candy box together. That lifts your average bill without discounting.</p>
<h2>Collections</h2>
<ul>
<li>${a('/product/elegant-vector-crockery-collection-design-9001', 'Elegant Vector')} and ${a('/product/elegant-vector-gold-crockery-collection-design-9005', 'Elegant Vector Gold')}</li>
<li>${a('/product/lotus-glow-crockery-collection-design-9002', 'Lotus Glow')}</li>
<li>${a('/product/peachy-bloom-crockery-collection-design-9003', 'Peachy Bloom')}</li>
<li>${a('/product/peacock-grace-crockery-collection-design-9004', 'Peacock Grace')}</li>
<li>Ribbed ceramic mug sets, ceramic snack bowl sets and candy sets with tray</li>
</ul>
<h2>Who buys our crockery</h2>
<p>Gift and home stores, ${a('/hotel-restaurant-serveware', 'hotels, cafés and restaurants')}, and companies building ${a('/corporate-gift-trays', 'premium corporate gift hampers')}. Read ${a('/blog/best-crockery-for-restaurants-cafes-india', 'the best crockery for restaurants and cafés in India')}.</p>`,
    faq: [
      ['Where can I buy premium crockery wholesale in Delhi?', 'Divine Home India supplies ceramic crockery collections wholesale from its Karol Bagh, New Delhi showroom, with delivery across Delhi NCR and India.'],
      ['Does your crockery match your serving trays?', 'Yes. Our crockery collections use the same prints as our tray sets, so shops can sell coordinated sets.'],
      ['Do you supply crockery to hotels and restaurants?', 'Yes. We supply crockery, snack sets and serving trays to hotels, cafés, restaurants and caterers.'],
      ['How do I get crockery trade prices?', 'Add products to the quote basket or WhatsApp +91 84594 95594 with designs and quantities.'],
    ],
    guides: ['best-crockery-for-restaurants-cafes-india', 'best-premium-serveware-brands-india', 'cafe-serveware-trays-platters', 'banquet-wedding-catering-serveware'],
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
