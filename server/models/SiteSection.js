import mongoose from 'mongoose';

const siteSectionSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    type: {
      type: String,
      required: true,
      enum: [
        'hero',
        'metal_ticker',
        'categories',
        'featured_products',
        'editorial_story',
        'promo_banner',
        'trust_badges',
        'testimonials',
        'bespoke_cta',
      ],
    },
    label: { type: String, required: true },
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    body: { type: String, default: '' },
    ctaText: { type: String, default: '' },
    ctaLink: { type: String, default: '/shop' },
    secondaryCtaText: { type: String, default: '' },
    secondaryCtaLink: { type: String, default: '' },
    image: { type: String, default: '' },
    secondaryImage: { type: String, default: '' },
    order: { type: Number, required: true, default: 0 },
    isVisible: { type: Boolean, default: true },
    settings: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteSection', siteSectionSchema);
