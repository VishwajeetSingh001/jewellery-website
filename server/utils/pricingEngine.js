import MetalRate from '../models/MetalRate.js';
import Product from '../models/Product.js';

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

/**
 * Computes transparent jewellery price breakdown for a product given current metal rates.
 * @param {Object} product - Product document or plain object
 * @param {Map|Object} ratesByKey - Map or object keyed by metalKey -> ratePerGram
 */
export function calculateProductPricing(product, ratesByKey = {}) {
  const getRate = (key) => {
    if (ratesByKey instanceof Map) return Number(ratesByKey.get(key) || 0);
    return Number(ratesByKey[key] || 0);
  };

  const taxPercent = Number(product.taxPercent ?? 3);
  const discountPercent = Number(product.discountPercent ?? 0);

  if (product.pricingMode === 'fixed') {
    const baseFixed = Number(product.fixedPrice || 0);
    const discountAmount = round2((baseFixed * discountPercent) / 100);
    const afterDiscount = Math.max(0, baseFixed - discountAmount);
    const taxAmount = round2((afterDiscount * taxPercent) / 100);
    const finalPrice = Math.round(afterDiscount + taxAmount);
    const compareAtPrice = discountPercent > 0 ? Math.round(baseFixed * (1 + taxPercent / 100)) : 0;

    return {
      computedPrice: finalPrice,
      compareAtPrice,
      priceBreakdown: {
        metalValue: round2(afterDiscount),
        makingCharges: 0,
        stoneValue: 0,
        subtotal: round2(afterDiscount),
        discountAmount,
        taxAmount,
        finalPrice,
        ratePerGramUsed: 0,
      },
    };
  }

  // Dynamic formula: (Net Weight * Metal Rate) + Making Charges + Stone Price - Discount + Tax
  const ratePerGram = getRate(product.metalKey);
  const netWeight = Number(product.netWeightGrams || 0);
  const metalValue = round2(netWeight * ratePerGram);

  let makingCharges = 0;
  const mcVal = Number(product.makingChargeValue || 0);
  if (product.makingChargeType === 'percentage') {
    makingCharges = round2((metalValue * mcVal) / 100);
  } else if (product.makingChargeType === 'per_gram') {
    makingCharges = round2(netWeight * mcVal);
  } else {
    makingCharges = round2(mcVal);
  }

  const stoneValue = product.stoneDetails?.hasStone
    ? round2(Number(product.stoneDetails.stonePrice || 0))
    : 0;

  const grossSubtotal = round2(metalValue + makingCharges + stoneValue);
  const discountAmount = round2((grossSubtotal * discountPercent) / 100);
  const subtotal = round2(Math.max(0, grossSubtotal - discountAmount));
  const taxAmount = round2((subtotal * taxPercent) / 100);
  const finalPrice = Math.round(subtotal + taxAmount);
  const compareAtPrice =
    discountPercent > 0 ? Math.round(grossSubtotal * (1 + taxPercent / 100)) : 0;

  return {
    computedPrice: finalPrice,
    compareAtPrice,
    priceBreakdown: {
      metalValue,
      makingCharges,
      stoneValue,
      subtotal: grossSubtotal,
      discountAmount,
      taxAmount,
      finalPrice,
      ratePerGramUsed: ratePerGram,
    },
  };
}

/**
 * Fetches all MetalRate records as a key -> ratePerGram map.
 */
export async function getRatesMap() {
  const rates = await MetalRate.find().lean();
  const map = {};
  for (const r of rates) {
    map[r.metalKey] = r.ratePerGram;
  }
  return map;
}

/**
 * Recalculates and persists computedPrice & priceBreakdown for all matching products.
 */
export async function recalculateProductsPricing(filter = {}) {
  const ratesMap = await getRatesMap();
  const products = await Product.find(filter);

  const bulkOps = products.map((prod) => {
    const calculated = calculateProductPricing(prod, ratesMap);
    return {
      updateOne: {
        filter: { _id: prod._id },
        update: {
          $set: {
            computedPrice: calculated.computedPrice,
            compareAtPrice: calculated.compareAtPrice,
            priceBreakdown: calculated.priceBreakdown,
          },
        },
      },
    };
  });

  if (bulkOps.length > 0) {
    await Product.bulkWrite(bulkOps);
  }

  return bulkOps.length;
}
