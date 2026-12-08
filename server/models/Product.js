import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, index: true },
    collectionTag: { type: String, default: 'Signature' },
    occasion: { type: String, default: 'Everyday Luxury' },
    description: { type: String, required: true },
    craftsmanshipNote: { type: String, default: '' },
    images: [{ type: String }],

    // Metal & Weight Specs
    metalKey: {
      type: String,
      enum: ['gold_24k', 'gold_22k', 'gold_18k', 'gold_14k', 'silver_925', 'platinum_950'],
      default: 'gold_22k',
    },
    metalTone: {
      type: String,
      enum: ['Yellow Gold', 'Rose Gold', 'White Gold', 'Sterling Silver', 'Platinum'],
      default: 'Yellow Gold',
    },
    purity: { type: String, default: '22K (916)' },
    grossWeightGrams: { type: Number, default: 0, min: 0 },
    netWeightGrams: { type: Number, required: true, min: 0 },

    // Gemstone Specs
    stoneDetails: {
      hasStone: { type: Boolean, default: false },
      stoneType: { type: String, default: '' },
      carat: { type: Number, default: 0, min: 0 },
      clarity: { type: String, default: '' },
      cut: { type: String, default: '' },
      stonePrice: { type: Number, default: 0, min: 0 },
    },

    // Pricing Customization
    pricingMode: {
      type: String,
      enum: ['dynamic', 'fixed'],
      default: 'dynamic',
    },
    makingChargeType: {
      type: String,
      enum: ['percentage', 'per_gram', 'flat'],
      default: 'percentage',
    },
    makingChargeValue: { type: Number, default: 12, min: 0 },
    taxPercent: { type: Number, default: 3, min: 0 },
    discountPercent: { type: Number, default: 0, min: 0, max: 90 },
    fixedPrice: { type: Number, default: 0, min: 0 },

    // Cached breakdown for fast listing & filtering
    computedPrice: { type: Number, default: 0, index: true },
    compareAtPrice: { type: Number, default: 0 },
    priceBreakdown: {
      metalValue: { type: Number, default: 0 },
      makingCharges: { type: Number, default: 0 },
      stoneValue: { type: Number, default: 0 },
      subtotal: { type: Number, default: 0 },
      discountAmount: { type: Number, default: 0 },
      taxAmount: { type: Number, default: 0 },
      finalPrice: { type: Number, default: 0 },
      ratePerGramUsed: { type: Number, default: 0 },
    },

    sizes: [{ type: String }],
    hallmarkCert: { type: String, default: 'BIS 916 Hallmarked' },
    stock: { type: Number, default: 5, min: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
