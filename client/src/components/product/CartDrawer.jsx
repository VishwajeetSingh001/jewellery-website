import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

export default function CartDrawer() {
  const { items, isDrawerOpen, setIsDrawerOpen, updateQuantity, removeItem, subtotal } = useCart();
  const { settings } = useStore();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setIsDrawerOpen(false)}
      />
      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E7DFD1] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C8A253]" />
            <h2 className="font-serif text-xl font-semibold text-[#141210]">Your Jewellery Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="p-2 rounded-full hover:bg-[#F3EDE2] transition"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-[#C8A253]/50 mb-4" />
              <p className="font-serif text-lg text-[#141210]">Your bag is empty</p>
              <p className="text-sm text-[#6E655F] mt-1 max-w-xs">
                Explore our hallmarked gold, diamond, and heritage pieces to begin your collection.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsDrawerOpen(false)}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition"
              >
                Browse Jewellery
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 p-3.5 bg-white rounded-2xl border border-[#ECE4D7] shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover bg-[#F3EDE2] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setIsDrawerOpen(false)}
                    className="font-serif text-base font-medium text-[#141210] hover:text-[#9E7B34] line-clamp-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#6E655F] mt-0.5">
                    {item.purity} • {item.netWeightGrams}g
                    {item.selectedSize ? ` • Size: ${item.selectedSize}` : ''}
                  </p>
                  {item.engraving && (
                    <p className="text-xs text-[#9E7B34] mt-0.5 italic">
                      Engraving: “{item.engraving}”
                    </p>
                  )}
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#E2D8C7] rounded-full bg-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="p-1.5 hover:text-[#9E7B34]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="p-1.5 hover:text-[#9E7B34]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#141210]">
                        {formatCurrency(
                          item.unitPrice * item.quantity,
                          settings?.currencySymbol,
                          settings?.currencyCode
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-[#8E837A] hover:text-red-600 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E7DFD1] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6E655F]">Estimated Total (Incl. Tax)</span>
              <span className="font-serif text-xl font-semibold text-[#141210]">
                {formatCurrency(subtotal, settings?.currencySymbol, settings?.currencyCode)}
              </span>
            </div>
            <Link
              to="/checkout"
              onClick={() => setIsDrawerOpen(false)}
              className="w-full py-3.5 px-6 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition flex items-center justify-center gap-2"
            >
              Proceed to Insured Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
