import { productPath } from '../utils/slug';
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { API_BASE_URL } from '../utils/api';
import Toast from '../components/Toast';
import { validateEmail, validateIndianPhone, formatPhoneInput } from '../utils/validation';
import { img, onImgError } from '../utils/img';
import { loadBuyer, saveBuyer, loadLastQuote, saveLastQuote } from '../utils/appMode';

const Cart = () => {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const [isRFQOpen, setIsRFQOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [lastQuote, setLastQuote] = useState(() => loadLastQuote());
  // Repeat buyers: name, company, phone, city come back pre-filled from this phone.
  const [quotationForm, setQuotationForm] = useState(() => ({
    name: '',
    company: '',
    email: '',
    phone: '',
    city: '',
    ...loadBuyer(),
    estimatedQuantity: '',
    specialInstructions: ''
  }));

  const rememberQuote = () => {
    saveBuyer(quotationForm);
    saveLastQuote(cart);
    setLastQuote(loadLastQuote());
  };

  const repeatLastQuote = () => {
    (lastQuote?.items || []).forEach(({ quantity, ...item }) => addToCart(item, quantity || 1));
    setToast({ message: 'Your last list is back in the basket. Change quantities and send.', type: 'success' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setQuotationForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({...prev, [name]: ''}));
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneInput(e.target.value);
    setQuotationForm(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) setErrors(prev => ({...prev, phone: ''}));
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setQuotationForm(prev => ({ ...prev, email: value }));
    if (errors.email) setErrors(prev => ({...prev, email: ''}));
  };

  const generateCartSummary = () => {
    return cart.map(item =>
      `🛍️ ${item.designName || item.title}
   Design: ${item.designNo || 'N/A'}
   SKU: ${item.sku}
   Category: ${item.category}
   Series: ${item.series || 'Elite Series'}
   Material: ${item.specs?.material || item.material || 'N/A'}
   Finish: ${item.specs?.finish || 'N/A'}
   Dimensions: ${item.specs?.dimensions || 'N/A'}
   Qty: ${item.quantity}
   Link: https://www.divinehomeindia.com${productPath(item)}`
    ).join('\n\n');
  };

  // 1. Submit RFQ Request -> ONLY sends data to Admin Panel (Database API)
  const handleRequestQuotation = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (quotationForm.email && !validateEmail(quotationForm.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (quotationForm.phone && !validateIndianPhone(quotationForm.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    if (
      !quotationForm.name.trim() ||
      !quotationForm.phone.trim() ||
      !quotationForm.city.trim() ||
      !quotationForm.estimatedQuantity.trim()
    ) {
      setToast({ message: 'Please fill in all required fields', type: 'error' });
      return;
    }

    if (cart.length === 0) {
      setToast({ message: 'Your cart is empty', type: 'error' });
      return;
    }

    setLoading(true);

    try {
      const leadPayload = {
        name: quotationForm.name,
        company: quotationForm.company || 'Cart RFQ Lead',
        phone: quotationForm.phone,
        email: quotationForm.email || 'N/A',
        quantity: quotationForm.estimatedQuantity || `${cart.reduce((sum, item) => sum + item.quantity, 0)} units`,
        city: quotationForm.city,
        instructions: `[BULK_CART_RFQ]\nQUOTATION REQUEST (${cart.length} products):\n\n${generateCartSummary()}\n\nSpecial Instructions: ${quotationForm.specialInstructions || 'None'}`,
        leadType: 'bulk-cart',
        cartItems: cart.map(item => ({
          productId: item._id,
          title: item.designName || item.title,
          designNo: item.designNo || '',
          sku: item.sku || '',
          category: item.category || '',
          series: item.series || '',
          material: item.specs?.material || item.material || '',
          finish: item.specs?.finish || '',
          dimensions: item.specs?.dimensions || '',
          wholesalePrice: Number(item.wholesalePrice) || 0,
          quantity: item.quantity,
          moq: item.moq || ''
        })),
        totalPrice: 0
      };

      const response = await fetch(`${API_BASE_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload)
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.details || result?.error || `Request failed (${response.status})`);
      }

      setToast({ message: 'Thank you! Your quote request is in. We will reply on WhatsApp with trade prices and stock.', type: 'success' });

      // Remember buyer + list on this phone, then clear the basket (buyer details stay for next time)
      rememberQuote();
      clearCart();
      setQuotationForm(prev => ({ ...prev, estimatedQuantity: '', specialInstructions: '' }));
      setTimeout(() => setIsRFQOpen(false), 1500);

    } catch (err) {
      console.error("RFQ Submit Error:", err);
      setToast({
        message: err.message === 'Failed to fetch'
          ? 'Could not reach the RFQ backend. Check the backend URL, server, and CORS configuration.'
          : `Could not save RFQ: ${err.message}`,
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // 2. Instant WhatsApp Quote -> Opens WhatsApp with prefilled message
  const handleWhatsAppQuote = () => {
    if (!quotationForm.name || !quotationForm.phone || !quotationForm.city) {
      setToast({ message: 'Please fill Name, Phone and City for WhatsApp quote', type: 'error' });
      return;
    }

    const whatsappMessage = `Hello! I would like to request a quotation for the following products:\n\n*QUOTATION REQUEST*\n━━━━━━━━━━━━━━━━━━━\n\n*Customer Details:*\n👤 Name: ${quotationForm.name}\n🏢 Company: ${quotationForm.company || 'N/A'}\n📱 Phone: ${quotationForm.phone}\n🏙️ City: ${quotationForm.city}\n\n*CART ITEMS (${cart.length} products):*\n━━━━━━━━━━━━━━━━━━━\n\n${generateCartSummary()}\n\n*REQUEST DETAILS:*\nEstimated Quantity: ${quotationForm.estimatedQuantity}\nSpecial Instructions: ${quotationForm.specialInstructions || 'None'}\n\n*TOTAL:*\n━━━━━━━━━━━━━━━━━━━\n📦 Products: ${cart.length}\n🔢 Total quantity: ${cart.reduce((sum, item) => sum + item.quantity, 0)}\n\nPlease share trade prices, stock and freight to my city. Thank you!`;

    rememberQuote();
    window.open(`https://wa.me/918459495594?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
  };

  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#FDFBF7] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#7a5c25] font-semibold mb-4">Quote basket</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-stone-900 mb-5 dhi-rise">Your basket is empty</h1>
          <p className="text-stone-600 text-[15px] leading-relaxed mb-10">
            Browse the catalogue and tap <strong className="text-stone-900">+ Add to quote</strong> on every piece you want.
            Send the whole list in one go and we reply with trade prices, stock and freight to your city.
          </p>
          <Link
            to="/collections"
            className="dhi-btn inline-block bg-stone-900 text-white py-4 px-10 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ '--btn-fill': '#7a5c25' }}
          >
            Browse the catalogue
          </Link>

          {lastQuote?.items?.length > 0 && (
            <div className="mt-12 pt-8 border-t border-stone-200 text-left">
              <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 font-semibold mb-1">Order again</p>
              <p className="font-serif text-xl text-stone-900 mb-4">
                Your last request · {new Date(lastQuote.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </p>
              <ul className="space-y-2 mb-5">
                {lastQuote.items.slice(0, 4).map((it) => (
                  <li key={it._id} className="flex justify-between gap-4 text-sm text-stone-700">
                    <span className="truncate">{it.designName || it.title}</span>
                    <span className="text-stone-500 flex-shrink-0">× {it.quantity}</span>
                  </li>
                ))}
                {lastQuote.items.length > 4 && (
                  <li className="text-sm text-stone-500">+ {lastQuote.items.length - 4} more</li>
                )}
              </ul>
              <button
                type="button"
                onClick={repeatLastQuote}
                className="w-full border border-stone-900 text-stone-900 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-stone-900 hover:text-white transition-colors"
              >
                Repeat this list
              </button>
            </div>
          )}
        </div>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 sm:mb-10 pb-6 border-b border-stone-200">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7a5c25] font-semibold mb-3">Request a quote</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-stone-900 dhi-rise">Your quote basket</h1>
          </div>
          <p className="text-sm text-stone-600">{cart.length} {cart.length === 1 ? 'product' : 'products'} · {totalQty} total qty</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Items */}
          <ul className="lg:col-span-2 divide-y divide-stone-200 border-y border-stone-200">
            {cart.map(item => (
              <li key={item._id} className="py-5 flex gap-4 sm:gap-6">
                <Link to={productPath(item)} className="w-24 h-28 sm:w-32 sm:h-40 flex-shrink-0 overflow-hidden bg-[#EFE9DF]">
                  <img
                    src={img(item.images?.[0] || '/images/dhi/mango-wood-trays.jpg', 240)}
                    onError={onImgError(item.images?.[0] || '/images/dhi/mango-wood-trays.jpg')}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-stone-500">{item.series || item.category}</p>
                  <Link to={productPath(item)} className="font-serif text-lg sm:text-xl text-stone-900 leading-snug mt-1 dhi-link self-start">
                    {item.title}
                  </Link>
                  <p className="text-xs text-stone-500 mt-1">SKU {item.sku}{item.designNo ? ` · Design ${item.designNo}` : ''}</p>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] uppercase tracking-[0.12em] text-stone-500">Qty</span>
                      <div className="flex items-center border border-stone-300 bg-white">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.title}`}
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="w-9 h-9 text-stone-700 hover:bg-stone-100 cursor-pointer"
                        >−</button>
                        <input
                          type="number"
                          min="1"
                          inputMode="numeric"
                          aria-label={`Quantity of ${item.title}`}
                          value={item.quantity}
                          onChange={(e) => {
                            const n = parseInt(e.target.value, 10);
                            if (!Number.isNaN(n) && n > 0) updateQuantity(item._id, Math.min(n, 99999));
                          }}
                          className="w-14 h-9 text-center text-sm font-semibold text-stone-900 border-x border-stone-300 focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-9 h-9 text-stone-700 hover:bg-stone-100 cursor-pointer"
                        >+</button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item._id)}
                      className="text-xs text-stone-500 hover:text-red-700 underline underline-offset-4 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-stone-200 p-6 sm:p-7 lg:sticky lg:top-28 space-y-6">
              <div>
                <h2 className="font-serif text-2xl text-stone-900">One quote for everything</h2>
                <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                  Send this list and our Karol Bagh trade desk replies with dealer prices, stock and freight to your city, usually the same working day.
                </p>
              </div>

              <dl className="text-sm space-y-2 py-4 border-y border-stone-200">
                <div className="flex justify-between"><dt className="text-stone-600">Products</dt><dd className="font-semibold text-stone-900">{cart.length}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-600">Total quantity</dt><dd className="font-semibold text-stone-900">{totalQty}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-600">Trade prices</dt><dd className="text-stone-900">Shared privately</dd></div>
              </dl>

              <button
                type="button"
                onClick={() => setIsRFQOpen(true)}
                className="dhi-btn w-full bg-stone-900 text-white py-4 font-semibold text-xs uppercase tracking-[0.16em] cursor-pointer"
                style={{ '--btn-fill': '#7a5c25' }}
              >
                Request quotation
              </button>

              <Link
                to="/collections"
                className="block w-full text-center border border-stone-300 hover:border-stone-900 text-stone-900 py-3.5 font-semibold text-xs uppercase tracking-[0.16em] transition-colors"
              >
                Add more products
              </Link>

              <button
                type="button"
                onClick={clearCart}
                className="block mx-auto text-xs text-stone-500 hover:text-stone-900 underline underline-offset-4 cursor-pointer"
              >
                Clear basket
              </button>

              <ul className="pt-4 border-t border-stone-200 text-xs text-stone-600 space-y-1.5">
                <li>Mix designs in one order</li>
                <li>Packed in corrugated cartons for safe transit</li>
                <li>Dispatched from New Delhi across India</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* RFQ Modal */}
      {isRFQOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl relative flex flex-col p-6 sm:p-8">
            
            {/* Close Button */}
            <button
              onClick={() => setIsRFQOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition-colors z-30 cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Body */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#7a5c25] font-bold mb-1">
                B2B TRADE DESK
              </p>
              
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-4 pr-10">
                Request your quotation
              </h2>

              <div className="bg-stone-50/80 border border-stone-200 rounded-2xl p-3 mb-4">
                <p className="text-[11px] uppercase tracking-widest font-bold text-stone-600 mb-1.5">
                  PRODUCTS IN THIS QUOTE:
                </p>
                <ul className="space-y-0.5">
                  {cart.map((item) => (
                    <li key={item._id} className="text-xs text-stone-700 font-medium">
                      • {item.designName || item.title} (Qty: {item.quantity})
                    </li>
                  ))}
                </ul>
              </div>

              <form id="cart-rfq-form" onSubmit={handleRequestQuotation} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={quotationForm.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-stone-50/50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-stone-900 focus:outline-none focus:border-[#C5A059]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                      COMPANY / RETAIL NAME
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={quotationForm.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Roastery Café & Kitchen"
                      className="w-full bg-stone-50/50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-stone-900 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={quotationForm.phone}
                      onChange={handlePhoneChange}
                      placeholder="+91 98765 43210"
                      className={`w-full bg-stone-50/50 border rounded-xl px-3.5 py-2.5 text-stone-900 focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500 focus:border-red-500' : 'border-stone-200 focus:border-[#C5A059]'
                      }`}
                      required
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                      BUSINESS EMAIL
                    </label>
                    <input
                      type="text"
                      name="email"
                      value={quotationForm.email}
                      onChange={handleEmailChange}
                      placeholder="procurement@brand.com"
                      className={`w-full bg-stone-50/50 border rounded-xl px-3.5 py-2.5 text-stone-900 focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500 focus:border-red-500' : 'border-stone-200 focus:border-[#C5A059]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                      ESTIMATED QUANTITY REQUIRED *
                    </label>
                    <input
                      type="text"
                      name="estimatedQuantity"
                      value={quotationForm.estimatedQuantity}
                      onChange={handleInputChange}
                      placeholder="e.g. 50 sets / 250 pcs"
                      className="w-full bg-stone-50/50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-stone-900 focus:outline-none focus:border-[#C5A059]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                      DELIVERY CITY / PINCODE *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={quotationForm.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Mumbai, 400001"
                      className="w-full bg-stone-50/50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-stone-900 focus:outline-none focus:border-[#C5A059]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-stone-700 mb-1">
                    CUSTOMIZATION OR SPECIAL INSTRUCTIONS
                  </label>
                  <textarea
                    name="specialInstructions"
                    value={quotationForm.specialInstructions}
                    onChange={handleInputChange}
                    placeholder="Need custom logo branding, specific glaze, or delivery details..."
                    rows="2"
                    className="w-full bg-stone-50/50 border border-stone-200 rounded-xl px-3.5 py-2 text-stone-900 focus:outline-none focus:border-[#C5A059] resize-none"
                  />
                </div>
              </form>
            </div>

            {/* Button Bar */}
            <div className="pt-4 mt-3 border-t border-stone-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppQuote}
                  className="bg-[#00B060] hover:bg-[#009b55] text-white py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors text-center cursor-pointer"
                >
                  <span>💬</span> INSTANT WHATSAPP QUOTE
                </button>

                <button
                  type="submit"
                  form="cart-rfq-form"
                  disabled={loading}
                  className="bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>✓</span> {loading ? 'SUBMITTING...' : 'SUBMIT RFQ REQUEST'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Cart;