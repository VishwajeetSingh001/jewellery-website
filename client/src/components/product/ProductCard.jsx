import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const { settings } = useStore();
  const { addItem, wishlist, toggleWishlist } = useCart();
  const isWishlisted = wishlist.includes(product._id);

  const imgSrc = product.images?.[0] || '/images/ring-solitaire.jpg';

  return (
    <div className="group bg-white rounded-2xl border border-[#ECE4D7] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C8A253]/50 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#F5EFE5]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={imgSrc}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#141210] text-[#FAF7F2] text-[10px] font-semibold uppercase tracking-wider">
              {product.discountPercent}% Off
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full bg-[#C8A253] text-white text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Bestseller
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product._id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition ${
            isWishlisted
              ? 'bg-[#141210] text-[#C8A253]'
              : 'bg-white/85 text-[#141210] hover:bg-white'
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick add overlay on hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => addItem(product)}
            disabled={product.stock === 0}
            className="w-full py-2.5 rounded-xl bg-[#141210]/90 hover:bg-[#C8A253] text-white text-xs font-medium tracking-wider uppercase backdrop-blur-md transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {product.stock === 0 ? 'Made to Order' : 'Add to Bag'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#8E837A]">
            <span>{product.purity}</span>
            <span>{product.netWeightGrams}g Net</span>
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="mt-1.5 block font-serif text-lg font-medium text-[#141210] group-hover:text-[#9E7B34] transition line-clamp-1"
          >
            {product.name}
          </Link>
          <p className="text-xs text-[#6E655F] mt-1 line-clamp-1">
            {product.metalTone}
            {product.stoneDetails?.hasStone ? ` • ${product.stoneDetails.stoneType}` : ''}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F3EDE2] flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-semibold text-[#141210]">
              {formatCurrency(
                product.computedPrice,
                settings?.currencySymbol,
                settings?.currencyCode
              )}
            </span>
            {product.compareAtPrice > product.computedPrice && (
              <span className="text-xs text-[#9C9289] line-through">
                {formatCurrency(
                  product.compareAtPrice,
                  settings?.currencySymbol,
                  settings?.currencyCode
                )}
              </span>
            )}
          </div>
          <span className="text-[11px] text-[#9E7B34] font-medium capitalize">
            {product.pricingMode === 'dynamic' ? 'Live Rate' : 'Atelier Fixed'}
          </span>
        </div>
      </div>
    </div>
  );
}
