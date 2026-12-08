import React from 'react';
import { Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

export default function PriceBreakdownCard({ product }) {
  const { settings } = useStore();
  const sym = settings?.currencySymbol || '₹';
  const code = settings?.currencyCode || 'INR';
  const bd = product.priceBreakdown || {};

  return (
    <div className="bg-[#F7F2E8] border border-[#E4D8C3] rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg font-semibold text-[#141210]">
          Transparent Price Breakdown
        </h3>
        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#9E7B34] font-semibold">
          <Info className="w-3.5 h-3.5" />
          {product.pricingMode === 'dynamic' ? 'Live Bullion Linked' : 'Fixed Atelier Price'}
        </span>
      </div>

      {product.pricingMode === 'dynamic' ? (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-[#4A433D]">
            <span>
              Metal Value ({product.netWeightGrams}g × {formatCurrency(bd.ratePerGramUsed, sym, code)}/g)
            </span>
            <span className="font-medium text-[#141210]">{formatCurrency(bd.metalValue, sym, code)}</span>
          </div>
          <div className="flex justify-between text-[#4A433D]">
            <span>
              Making Charges (
              {product.makingChargeType === 'percentage'
                ? `${product.makingChargeValue}%`
                : product.makingChargeType === 'per_gram'
                ? `${formatCurrency(product.makingChargeValue, sym, code)}/g`
                : 'Flat'}
              )
            </span>
            <span className="font-medium text-[#141210]">
              {formatCurrency(bd.makingCharges, sym, code)}
            </span>
          </div>
          {bd.stoneValue > 0 && (
            <div className="flex justify-between text-[#4A433D]">
              <span>
                Gemstone / Diamond ({product.stoneDetails?.carat || 0} ct{' '}
                {product.stoneDetails?.stoneType})
              </span>
              <span className="font-medium text-[#141210]">
                {formatCurrency(bd.stoneValue, sym, code)}
              </span>
            </div>
          )}
          {bd.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Atelier Discount ({product.discountPercent}%)</span>
              <span>-{formatCurrency(bd.discountAmount, sym, code)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#4A433D]">
            <span>GST / Jewellery Tax ({product.taxPercent}%)</span>
            <span className="font-medium text-[#141210]">
              {formatCurrency(bd.taxAmount, sym, code)}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-[#4A433D]">
            <span>Curated Atelier Value</span>
            <span className="font-medium text-[#141210]">{formatCurrency(bd.metalValue, sym, code)}</span>
          </div>
          {bd.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Atelier Discount ({product.discountPercent}%)</span>
              <span>-{formatCurrency(bd.discountAmount, sym, code)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#4A433D]">
            <span>GST / Jewellery Tax ({product.taxPercent}%)</span>
            <span className="font-medium text-[#141210]">{formatCurrency(bd.taxAmount, sym, code)}</span>
          </div>
        </div>
      )}

      <div className="pt-3 border-t border-[#DFD2BC] flex items-center justify-between">
        <span className="font-medium text-[#141210]">Final Price</span>
        <span className="font-serif text-2xl font-semibold text-[#141210]">
          {formatCurrency(product.computedPrice, sym, code)}
        </span>
      </div>
    </div>
  );
}
