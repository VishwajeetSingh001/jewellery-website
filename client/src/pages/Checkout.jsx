import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import api from '../api/client';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/formatters';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { settings } = useStore();
  const sym = settings?.currencySymbol || '₹';
  const code = settings?.currencyCode || 'INR';

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [error, setError] = useState('');

  const applyPromo = () => {
    const matched = settings?.promoCodes?.find(
      (p) => p.isActive && p.code.toUpperCase() === promoInput.trim().toUpperCase()
    );
    if (matched) {
      setAppliedPromo(matched);
      setError('');
    } else {
      setAppliedPromo(null);
      setError('Invalid or inactive promo code (try AURELIA10)');
    }
  };

  const discountAmount = appliedPromo
    ? Math.round((subtotal * appliedPromo.discountPercent) / 100)
    : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/orders', {
        orderType: 'order',
        customer,
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          quantity: i.quantity,
          selectedSize: i.selectedSize,
          engraving: i.engraving,
        })),
        promoCode: appliedPromo?.code || '',
        notes,
      });
      setConfirmedOrder(res.data.order);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
          Order Confirmed
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210]">
          Thank You, {confirmedOrder.customer.name}
        </h1>
        <p className="text-sm text-[#59514B]">
          Your reference number is{' '}
          <strong className="text-[#141210]">{confirmedOrder.orderNumber}</strong>. Our vault
          concierge will share insured dispatch tracking shortly.
        </p>
        <div className="bg-white rounded-2xl border border-[#ECE4D7] p-6 text-left space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[#6E655F]">Pieces Ordered</span>
            <span className="font-medium">{confirmedOrder.items.length}</span>
          </div>
          <div className="flex justify-between text-base font-semibold pt-2 border-t border-[#F3EDE2]">
            <span>Total Confirmed</span>
            <span>{formatCurrency(confirmedOrder.total, sym, code)}</span>
          </div>
        </div>
        <Link
          to="/shop"
          className="inline-block px-7 py-3 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition"
        >
          Continue Exploring
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210] mb-8">
        Insured Atelier Checkout
      </h1>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#ECE4D7] p-12 text-center space-y-4">
          <p className="font-serif text-2xl">Your jewellery bag is currently empty</p>
          <Link
            to="/shop"
            className="inline-block px-7 py-3 rounded-full bg-[#141210] text-white text-sm font-medium"
          >
            Browse Fine Jewellery
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-3xl border border-[#ECE4D7] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl font-semibold">Delivery & Contact Details</h2>
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-sm">{error}</div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                className="px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                className="px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
              />
            </div>
            <input
              type="tel"
              required
              placeholder="Mobile Number (for OTP Vault Delivery)"
              value={customer.phone}
              onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
            />
            <input
              type="text"
              required
              placeholder="Street Address & Apartment"
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="City"
                value={customer.city}
                onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                className="px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
              />
              <input
                type="text"
                required
                placeholder="Postal / PIN Code"
                value={customer.postalCode}
                onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                className="px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Gift note or delivery instructions (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#141210] hover:bg-[#C8A253] text-white text-sm font-semibold tracking-wide transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4" />
              {submitting ? 'Confirming Order...' : `Confirm Order (${formatCurrency(finalTotal, sym, code)})`}
            </button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl border border-[#ECE4D7] p-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold">Order Summary</h2>
              <div className="space-y-3 divide-y divide-[#F3EDE2]">
                {items.map((item) => (
                  <div key={item.key} className="pt-3 first:pt-0 flex gap-3 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover bg-[#F3EDE2]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-semibold line-clamp-1">{item.name}</p>
                      <p className="text-xs text-[#6E655F]">
                        Qty {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}
                      </p>
                    </div>
                    <span className="text-sm font-semibold">
                      {formatCurrency(item.unitPrice * item.quantity, sym, code)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="pt-3 border-t border-[#EFE8DC] flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-[#8E837A] absolute left-3 top-3" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (e.g. AURELIA10)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#DED4C4] text-sm uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyPromo}
                  className="px-4 py-2 rounded-xl bg-[#F3EDE2] hover:bg-[#C8A253] hover:text-white text-xs font-semibold uppercase tracking-wider transition"
                >
                  Apply
                </button>
              </div>

              <div className="pt-3 border-t border-[#EFE8DC] space-y-2 text-sm">
                <div className="flex justify-between text-[#6E655F]">
                  <span>Subtotal (Incl. Tax)</span>
                  <span>{formatCurrency(subtotal, sym, code)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Promo ({appliedPromo.code})</span>
                    <span>-{formatCurrency(discountAmount, sym, code)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6E655F]">
                  <span>Insured Vault Shipping</span>
                  <span className="text-emerald-700 font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EFE8DC] text-lg font-semibold">
                  <span>Total Payable</span>
                  <span className="font-serif">{formatCurrency(finalTotal, sym, code)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
