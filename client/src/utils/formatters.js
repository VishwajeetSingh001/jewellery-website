export function formatCurrency(amount, symbol = '₹', code = 'INR') {
  const num = Math.round(Number(amount) || 0);
  const locale = code === 'INR' ? 'en-IN' : 'en-US';
  return `${symbol}${num.toLocaleString(locale)}`;
}

export function previewProductPricing(form, ratesMap = {}) {
  const taxPercent = Number(form.taxPercent ?? 3);
  const discountPercent = Number(form.discountPercent ?? 0);

  if (form.pricingMode === 'fixed') {
    const base = Number(form.fixedPrice || 0);
    const discountAmount = (base * discountPercent) / 100;
    const afterDiscount = Math.max(0, base - discountAmount);
    const taxAmount = (afterDiscount * taxPercent) / 100;
    return {
      metalValue: Math.round(afterDiscount),
      makingCharges: 0,
      stoneValue: 0,
      discountAmount: Math.round(discountAmount),
      taxAmount: Math.round(taxAmount),
      finalPrice: Math.round(afterDiscount + taxAmount),
      ratePerGramUsed: 0,
    };
  }

  const rate = Number(ratesMap[form.metalKey] || 0);
  const netWeight = Number(form.netWeightGrams || 0);
  const metalValue = netWeight * rate;

  let makingCharges = 0;
  const mcVal = Number(form.makingChargeValue || 0);
  if (form.makingChargeType === 'percentage') {
    makingCharges = (metalValue * mcVal) / 100;
  } else if (form.makingChargeType === 'per_gram') {
    makingCharges = netWeight * mcVal;
  } else {
    makingCharges = mcVal;
  }

  const stoneValue = form.stoneDetails?.hasStone ? Number(form.stoneDetails.stonePrice || 0) : 0;
  const gross = metalValue + makingCharges + stoneValue;
  const discountAmount = (gross * discountPercent) / 100;
  const afterDiscount = Math.max(0, gross - discountAmount);
  const taxAmount = (afterDiscount * taxPercent) / 100;

  return {
    metalValue: Math.round(metalValue),
    makingCharges: Math.round(makingCharges),
    stoneValue: Math.round(stoneValue),
    discountAmount: Math.round(discountAmount),
    taxAmount: Math.round(taxAmount),
    finalPrice: Math.round(afterDiscount + taxAmount),
    ratePerGramUsed: rate,
  };
}
