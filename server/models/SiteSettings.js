import mongoose from 'mongoose';

const promoCodeSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, uppercase: true, trim: true },
    discountPercent: { type: Number, required: true, min: 1, max: 70 },
    description: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    singletonKey: { type: String, default: 'default', unique: true },
    storeName: { type: String, default: 'Aurelia & Co.' },
    tagline: { type: String, default: 'Fine Gold, Diamond & Heritage Atelier' },
    currencySymbol: { type: String, default: '₹' },
    currencyCode: { type: String, default: 'INR' },
    announcementEnabled: { type: Boolean, default: true },
    announcementText: {
      type: String,
      default: 'Complimentary Insured Express Delivery & Lifetime Exchange on All Hallmarked Jewellery',
    },
    accentColor: { type: String, default: '#C8A253' },
    contactEmail: { type: String, default: 'concierge@aureliaatelier.com' },
    contactPhone: { type: String, default: '+91 98200 45120' },
    address: { type: String, default: '14 Heritage Walk, Kala Ghoda, Mumbai 400001' },
    promoCodes: [promoCodeSchema],
  },
  { timestamps: true }
);

export default mongoose.model('SiteSettings', siteSettingsSchema);
