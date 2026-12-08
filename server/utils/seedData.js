import User from '../models/User.js';
import MetalRate from '../models/MetalRate.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import SiteSection from '../models/SiteSection.js';
import SiteSettings from '../models/SiteSettings.js';
import { calculateProductPricing } from './pricingEngine.js';

export const DEFAULT_RATES = [
  {
    metalKey: 'gold_24k',
    label: '24K Pure Gold (999)',
    purity: '999',
    ratePerGram: 7850,
    trend: 'up',
    changePercent: 0.45,
  },
  {
    metalKey: 'gold_22k',
    label: '22K Hallmark Gold (916)',
    purity: '916',
    ratePerGram: 7200,
    trend: 'up',
    changePercent: 0.38,
  },
  {
    metalKey: 'gold_18k',
    label: '18K Fine Gold (750)',
    purity: '750',
    ratePerGram: 5900,
    trend: 'stable',
    changePercent: 0.12,
  },
  {
    metalKey: 'gold_14k',
    label: '14K Everyday Gold (585)',
    purity: '585',
    ratePerGram: 4620,
    trend: 'stable',
    changePercent: 0,
  },
  {
    metalKey: 'silver_925',
    label: '925 Sterling Silver',
    purity: '925',
    ratePerGram: 98,
    trend: 'down',
    changePercent: -0.25,
  },
  {
    metalKey: 'platinum_950',
    label: 'Platinum (950)',
    purity: '950',
    ratePerGram: 3150,
    trend: 'up',
    changePercent: 0.2,
  },
];

export const DEFAULT_CATEGORIES = [
  {
    name: 'Rings',
    slug: 'rings',
    description: 'Solitaires, eternity bands, and sculptural gold rings.',
    iconKey: 'ring',
    image: '/images/ring-solitaire.jpg',
    displayOrder: 1,
    isActive: true,
  },
  {
    name: 'Necklaces',
    slug: 'necklaces',
    description: 'Heritage chokers, layered chains, and diamond pendants.',
    iconKey: 'necklace',
    image: '/images/necklace-heritage.jpg',
    displayOrder: 2,
    isActive: true,
  },
  {
    name: 'Earrings',
    slug: 'earrings',
    description: 'Chandelier drops, pearl studs, and everyday hoops.',
    iconKey: 'earrings',
    image: '/images/earrings-drop.jpg',
    displayOrder: 3,
    isActive: true,
  },
  {
    name: 'Bracelets',
    slug: 'bracelets',
    description: 'Tennis bracelets, sculpted cuffs, and heirloom bangles.',
    iconKey: 'bracelet',
    image: '/images/bracelet-cuff.jpg',
    displayOrder: 4,
    isActive: true,
  },
  {
    name: 'Bridal',
    slug: 'bridal',
    description: 'Bespoke bridal suites handcrafted for milestone moments.',
    iconKey: 'bridal',
    image: '/images/bridal-set.jpg',
    displayOrder: 5,
    isActive: true,
  },
];

export const DEFAULT_PRODUCTS = [
  {
    name: 'Lumiere Oval Solitaire Ring',
    slug: 'lumiere-oval-solitaire-ring',
    sku: 'AUR-RG-101',
    category: 'rings',
    collectionTag: 'Signature',
    occasion: 'Engagement & Bridal',
    description:
      'An 18K warm yellow gold cathedral band cradling an ethically sourced oval-cut diamond with hidden gallery pavé accents.',
    craftsmanshipNote: 'Hand-forged in our Kala Ghoda atelier over 24 hours of precision setting.',
    images: ['/images/ring-solitaire.jpg'],
    metalKey: 'gold_18k',
    metalTone: 'Yellow Gold',
    purity: '18K (750)',
    grossWeightGrams: 4.45,
    netWeightGrams: 4.1,
    stoneDetails: {
      hasStone: true,
      stoneType: 'Natural Diamond (IGI)',
      carat: 1.05,
      clarity: 'VVS1 / E',
      cut: 'Oval Brilliant',
      stonePrice: 118000,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'percentage',
    makingChargeValue: 14,
    taxPercent: 3,
    discountPercent: 5,
    sizes: ['US 5', 'US 6', 'US 7', 'US 8', 'US 9'],
    hallmarkCert: 'BIS 750 & IGI Certified',
    stock: 6,
    isFeatured: true,
    isBestSeller: true,
  },
  {
    name: 'Maharani Kundan Filigree Necklace',
    slug: 'maharani-kundan-filigree-necklace',
    sku: 'AUR-NK-204',
    category: 'necklaces',
    collectionTag: 'Heritage',
    occasion: 'Bridal & Festive',
    description:
      'Intricately woven 22K hallmarked gold collar featuring hand-carved floral motifs, freshwater pearls, and uncut polki accents.',
    craftsmanshipNote: 'Crafted by fourth-generation goldsmiths using traditional granulation.',
    images: ['/images/necklace-heritage.jpg'],
    metalKey: 'gold_22k',
    metalTone: 'Yellow Gold',
    purity: '22K (916)',
    grossWeightGrams: 34.2,
    netWeightGrams: 31.5,
    stoneDetails: {
      hasStone: true,
      stoneType: 'Polki & South Sea Pearl',
      carat: 4.2,
      clarity: 'Natural',
      cut: 'Rose Uncut',
      stonePrice: 46000,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'percentage',
    makingChargeValue: 16,
    taxPercent: 3,
    discountPercent: 0,
    sizes: ['16 Inch', '18 Inch'],
    hallmarkCert: 'BIS 916 HUID Hallmarked',
    stock: 3,
    isFeatured: true,
    isBestSeller: true,
  },
  {
    name: 'Celeste Emerald & Diamond Drops',
    slug: 'celeste-emerald-diamond-drops',
    sku: 'AUR-ER-308',
    category: 'earrings',
    collectionTag: 'Atelier',
    occasion: 'Evening & Gala',
    description:
      'Luminous Zambian emerald teardrops suspended beneath cascading marquise diamonds set in 18K rose gold.',
    craftsmanshipNote: 'Articulated links allow gentle movement that catches candlelight effortlessly.',
    images: ['/images/earrings-drop.jpg'],
    metalKey: 'gold_18k',
    metalTone: 'Rose Gold',
    purity: '18K (750)',
    grossWeightGrams: 9.8,
    netWeightGrams: 8.9,
    stoneDetails: {
      hasStone: true,
      stoneType: 'Emerald & Diamond',
      carat: 2.6,
      clarity: 'VS1 / F',
      cut: 'Pear & Marquise',
      stonePrice: 74000,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'per_gram',
    makingChargeValue: 1150,
    taxPercent: 3,
    discountPercent: 8,
    sizes: ['Standard Post'],
    hallmarkCert: 'BIS 750 & IGI Certified',
    stock: 5,
    isFeatured: true,
    isBestSeller: false,
  },
  {
    name: 'Sovereign Twisted Gold Cuff',
    slug: 'sovereign-twisted-gold-cuff',
    sku: 'AUR-BR-412',
    category: 'bracelets',
    collectionTag: 'Modernist',
    occasion: 'Everyday Luxury',
    description:
      'Architectural sculptural cuff in mirror-polished 22K gold with subtle satin-brushed inner bevels for effortless stacking.',
    craftsmanshipNote: 'Precision-cast and hand-burnished for fluid wrist ergonomics.',
    images: ['/images/bracelet-cuff.jpg'],
    metalKey: 'gold_22k',
    metalTone: 'Yellow Gold',
    purity: '22K (916)',
    grossWeightGrams: 18.4,
    netWeightGrams: 18.4,
    stoneDetails: {
      hasStone: false,
      stoneType: '',
      carat: 0,
      clarity: '',
      cut: '',
      stonePrice: 0,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'percentage',
    makingChargeValue: 11,
    taxPercent: 3,
    discountPercent: 0,
    sizes: ['2.4 (S)', '2.6 (M)', '2.8 (L)'],
    hallmarkCert: 'BIS 916 HUID Hallmarked',
    stock: 8,
    isFeatured: true,
    isBestSeller: true,
  },
  {
    name: 'Aurelia Royal Bridal Choker Set',
    slug: 'aurelia-royal-bridal-choker-set',
    sku: 'AUR-BD-501',
    category: 'bridal',
    collectionTag: 'Bridal Couture',
    occasion: 'Bridal & Festive',
    description:
      'Complete heirloom bridal ensemble pairing a statement 22K gold collar choker with matching jhumka drops and maang tikka.',
    craftsmanshipNote: 'Bespoke sizing and complimentary velvet heirloom vault case included.',
    images: ['/images/bridal-set.jpg'],
    metalKey: 'gold_22k',
    metalTone: 'Yellow Gold',
    purity: '22K (916)',
    grossWeightGrams: 68.5,
    netWeightGrams: 62.0,
    stoneDetails: {
      hasStone: true,
      stoneType: 'Ruby, Polki & Pearl',
      carat: 9.5,
      clarity: 'Fine Natural',
      cut: 'Cabochon & Polki',
      stonePrice: 95000,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'percentage',
    makingChargeValue: 15,
    taxPercent: 3,
    discountPercent: 5,
    sizes: ['Adjustable Silk Dori'],
    hallmarkCert: 'BIS 916 HUID Hallmarked',
    stock: 2,
    isFeatured: true,
    isBestSeller: false,
  },
  {
    name: 'Vespera Platinum Pavé Band',
    slug: 'vespera-platinum-pave-band',
    sku: 'AUR-RG-119',
    category: 'rings',
    collectionTag: 'Modernist',
    occasion: 'Anniversary & Milestone',
    description:
      'Half-eternity band crafted in rare 950 platinum, micro-set with 18 full-cut round brilliant diamonds.',
    craftsmanshipNote: 'Hypoallergenic dense platinum alloy built to retain white lustre for generations.',
    images: ['/images/ring-pave.jpg'],
    metalKey: 'platinum_950',
    metalTone: 'Platinum',
    purity: '950 Platinum',
    grossWeightGrams: 5.1,
    netWeightGrams: 4.8,
    stoneDetails: {
      hasStone: true,
      stoneType: 'Natural Diamond',
      carat: 0.65,
      clarity: 'VVS2 / E',
      cut: 'Round Brilliant',
      stonePrice: 52000,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'flat',
    makingChargeValue: 9500,
    taxPercent: 3,
    discountPercent: 0,
    sizes: ['US 5', 'US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
    hallmarkCert: 'PGI Platinum 950 & IGI',
    stock: 9,
    isFeatured: false,
    isBestSeller: true,
  },
  {
    name: 'Solstice Pearl & Gold Pendant',
    slug: 'solstice-pearl-gold-pendant',
    sku: 'AUR-NK-215',
    category: 'necklaces',
    collectionTag: 'Signature',
    occasion: 'Everyday Luxury',
    description:
      'Minimalist 18K yellow gold medallion framing a luminous South Sea pearl suspended from a fine cable chain.',
    craftsmanshipNote: 'Designed for effortless day-to-evening layering.',
    images: ['/images/necklace-pendant.jpg'],
    metalKey: 'gold_18k',
    metalTone: 'Yellow Gold',
    purity: '18K (750)',
    grossWeightGrams: 6.2,
    netWeightGrams: 5.4,
    stoneDetails: {
      hasStone: true,
      stoneType: 'South Sea Pearl & Diamond Accent',
      carat: 0.15,
      clarity: 'VS1 / F',
      cut: 'Round Cabochon',
      stonePrice: 14500,
    },
    pricingMode: 'dynamic',
    makingChargeType: 'percentage',
    makingChargeValue: 12,
    taxPercent: 3,
    discountPercent: 10,
    sizes: ['16 Inch', '18 Inch', '20 Inch'],
    hallmarkCert: 'BIS 750 Hallmarked',
    stock: 11,
    isFeatured: false,
    isBestSeller: true,
  },
  {
    name: 'Seraphina Diamond Tennis Bracelet',
    slug: 'seraphina-diamond-tennis-bracelet',
    sku: 'AUR-BR-430',
    category: 'bracelets',
    collectionTag: 'Atelier',
    occasion: 'Evening & Gala',
    description:
      'An unbroken ribbon of 48 matched round diamonds articulated in sleek 18K white gold four-prong baskets.',
    craftsmanshipNote: 'Equipped with a concealed double-safety box clasp.',
    images: ['/images/bracelet-tennis.jpg'],
    metalKey: 'gold_18k',
    metalTone: 'White Gold',
    purity: '18K (750)',
    grossWeightGrams: 11.9,
    netWeightGrams: 10.6,
    stoneDetails: {
      hasStone: true,
      stoneType: 'Natural Diamond',
      carat: 3.2,
      clarity: 'VVS2 / F',
      cut: 'Round Brilliant',
      stonePrice: 185000,
    },
    pricingMode: 'fixed',
    fixedPrice: 265000,
    taxPercent: 3,
    discountPercent: 6,
    sizes: ['6.5 Inch', '7.0 Inch', '7.5 Inch'],
    hallmarkCert: 'BIS 750 & IGI Certified',
    stock: 4,
    isFeatured: true,
    isBestSeller: false,
  },
];

export const DEFAULT_SECTIONS = [
  {
    key: 'hero_main',
    type: 'hero',
    label: 'Hero Editorial Banner',
    title: 'Timeless Gold & Sculpted Radiance',
    subtitle: 'AUTUMN ATELIER COLLECTION',
    body: 'Heirloom-grade 22K gold, ethically sourced solitaires, and transparent live metal pricing crafted for modern collectors.',
    ctaText: 'Explore Collection',
    ctaLink: '/shop',
    secondaryCtaText: 'Bespoke Consultation',
    secondaryCtaLink: '#bespoke',
    image: '/images/hero-atelier.jpg',
    order: 1,
    isVisible: true,
    settings: { overlayOpacity: 45, alignment: 'left' },
  },
  {
    key: 'live_metal_ticker',
    type: 'metal_ticker',
    label: 'Live Metal Rates Strip',
    title: 'Today’s Certified Bullion & Purity Rates',
    subtitle: 'Updated directly by our treasury desk',
    order: 2,
    isVisible: true,
    settings: { showTrends: true },
  },
  {
    key: 'category_showcase',
    type: 'categories',
    label: 'Jewellery Categories',
    title: 'Curated by Silhouette',
    subtitle: 'EXPLORE CATEGORIES',
    body: 'Discover signature designs across every form, cast in hallmarked gold, platinum, and fine gemstones.',
    order: 3,
    isVisible: true,
    settings: { columns: 5 },
  },
  {
    key: 'featured_collection',
    type: 'featured_products',
    label: 'Signature Collection Grid',
    title: 'The Signature Showcase',
    subtitle: 'HANDPICKED MASTERPIECES',
    body: 'Each creation displays its exact weight, making charge, and live rate breakdown with zero hidden fees.',
    ctaText: 'View All Pieces',
    ctaLink: '/shop',
    order: 4,
    isVisible: true,
    settings: { limit: 4, filterMode: 'featured' },
  },
  {
    key: 'craftsmanship_story',
    type: 'editorial_story',
    label: 'Atelier Craftsmanship Story',
    title: 'Three Generations of Master Goldsmiths',
    subtitle: 'OUR HERITAGE & ETHICS',
    body: 'Every Aurelia piece begins as hand-drawn gouache sketches before being shaped by master artisans. We pair heritage filigree with modern precision and full price transparency.',
    ctaText: 'Browse Heritage Pieces',
    ctaLink: '/shop?collectionTag=Heritage',
    image: '/images/craftsmanship-atelier.jpg',
    order: 5,
    isVisible: true,
    settings: { imagePosition: 'left' },
  },
  {
    key: 'festive_promo',
    type: 'promo_banner',
    label: 'Festive & Bridal Offer Banner',
    title: 'Bridal Couture Privileges',
    subtitle: 'LIMITED SEASON OFFER',
    body: 'Enjoy 10% off Making Charges on all Bridal & Heritage necklaces. Use code AURELIA10 at checkout.',
    ctaText: 'Shop Bridal Couture',
    ctaLink: '/shop?category=bridal',
    image: '/images/bridal-set.jpg',
    order: 6,
    isVisible: true,
    settings: { promoBadge: 'CODE: AURELIA10' },
  },
  {
    key: 'trust_hallmarks',
    type: 'trust_badges',
    label: 'Certifications & Guarantees',
    title: 'The Aurelia Standard of Trust',
    subtitle: 'GUARANTEED PURITY',
    order: 7,
    isVisible: true,
    settings: {},
  },
  {
    key: 'client_testimonials',
    type: 'testimonials',
    label: 'Client Stories',
    title: 'Cherished by Collectors',
    subtitle: 'CLIENT REVIEWS',
    order: 8,
    isVisible: true,
    settings: {},
  },
  {
    key: 'bespoke_commission',
    type: 'bespoke_cta',
    label: 'Custom Jewellery & Consultation',
    title: 'Commission a Bespoke Heirloom',
    subtitle: 'PRIVATE ATELIER SERVICE',
    body: 'Work one-on-one with our gemologists to craft custom engagement rings, bridal suites, or restyle family gold.',
    ctaText: 'Request Private Consultation',
    ctaLink: '#bespoke',
    order: 9,
    isVisible: true,
    settings: {},
  },
];

export async function seedDatabase({ force = false } = {}) {
  // 1. Settings
  const existingSettings = await SiteSettings.findOne({ singletonKey: 'default' });
  if (!existingSettings || force) {
    await SiteSettings.findOneAndUpdate(
      { singletonKey: 'default' },
      {
        $set: {
          singletonKey: 'default',
          storeName: 'Aurelia & Co.',
          tagline: 'Fine Gold, Diamond & Heritage Atelier',
          currencySymbol: '₹',
          currencyCode: 'INR',
          announcementEnabled: true,
          announcementText:
            'Complimentary Insured Express Delivery & 100% Transparent Live Gold Pricing — Use AURELIA10 for 10% Off',
          accentColor: '#C8A253',
          contactEmail: 'concierge@aureliaatelier.com',
          contactPhone: '+91 98200 45120',
          address: '14 Heritage Walk, Kala Ghoda, Mumbai 400001',
          promoCodes: [
            { code: 'AURELIA10', discountPercent: 10, description: '10% Atelier Privilege', isActive: true },
            { code: 'BRIDAL5', discountPercent: 5, description: '5% Bridal Suite Offer', isActive: true },
          ],
        },
      },
      { upsert: true, new: true }
    );
  }

  // 2. Admin User
  const adminEmail = 'admin@aurelia.com';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: 'Atelier Director',
      email: adminEmail,
      password: 'admin123',
      role: 'admin',
    });
  }

  // 3. Metal Rates
  const rateCount = await MetalRate.countDocuments();
  if (rateCount === 0 || force) {
    if (force) await MetalRate.deleteMany({});
    await MetalRate.insertMany(DEFAULT_RATES);
  }

  const rates = await MetalRate.find().lean();
  const ratesMap = {};
  rates.forEach((r) => {
    ratesMap[r.metalKey] = r.ratePerGram;
  });

  // 4. Categories
  const catCount = await Category.countDocuments();
  if (catCount === 0 || force) {
    if (force) await Category.deleteMany({});
    await Category.insertMany(DEFAULT_CATEGORIES);
  }

  // 5. Products
  const prodCount = await Product.countDocuments();
  if (prodCount === 0 || force) {
    if (force) await Product.deleteMany({});
    const prepared = DEFAULT_PRODUCTS.map((p) => {
      const pricing = calculateProductPricing(p, ratesMap);
      return {
        ...p,
        computedPrice: pricing.computedPrice,
        compareAtPrice: pricing.compareAtPrice,
        priceBreakdown: pricing.priceBreakdown,
      };
    });
    await Product.insertMany(prepared);
  }

  // 6. Sections
  const secCount = await SiteSection.countDocuments();
  if (secCount === 0 || force) {
    if (force) await SiteSection.deleteMany({});
    await SiteSection.insertMany(DEFAULT_SECTIONS);
  }
}
