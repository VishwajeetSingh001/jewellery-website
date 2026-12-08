import Product from '../models/Product.js';
import {
  calculateProductPricing,
  getRatesMap,
  recalculateProductsPricing,
} from '../utils/pricingEngine.js';

const slugify = (str) =>
  String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export async function listProducts(req, res) {
  try {
    const {
      category,
      metalKey,
      metalTone,
      occasion,
      collectionTag,
      search,
      minPrice,
      maxPrice,
      featured,
      bestSeller,
      inStock,
      includeInactive,
      sort = 'featured',
      limit = 50,
    } = req.query;

    const filter = {};
    if (includeInactive !== 'true') {
      filter.isActive = true;
    }
    if (category && category !== 'all') filter.category = category;
    if (metalKey && metalKey !== 'all') filter.metalKey = metalKey;
    if (metalTone && metalTone !== 'all') filter.metalTone = metalTone;
    if (occasion && occasion !== 'all') filter.occasion = occasion;
    if (collectionTag && collectionTag !== 'all') filter.collectionTag = collectionTag;
    if (featured === 'true') filter.isFeatured = true;
    if (bestSeller === 'true') filter.isBestSeller = true;
    if (inStock === 'true') filter.stock = { $gt: 0 };

    if (minPrice || maxPrice) {
      filter.computedPrice = {};
      if (minPrice) filter.computedPrice.$gte = Number(minPrice);
      if (maxPrice) filter.computedPrice.$lte = Number(maxPrice);
    }

    if (search) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { sku: regex },
        { category: regex },
        { description: regex },
        { 'stoneDetails.stoneType': regex },
      ];
    }

    let sortObj = { isFeatured: -1, createdAt: -1 };
    if (sort === 'price_asc') sortObj = { computedPrice: 1 };
    else if (sort === 'price_desc') sortObj = { computedPrice: -1 };
    else if (sort === 'newest') sortObj = { createdAt: -1 };
    else if (sort === 'weight_desc') sortObj = { netWeightGrams: -1 };

    const products = await Product.find(filter).sort(sortObj).limit(Number(limit)).lean();
    res.json({ products, count: products.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getProductBySlug(req, res) {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function createProduct(req, res) {
  try {
    const payload = { ...req.body };
    payload.slug = payload.slug ? slugify(payload.slug) : `${slugify(payload.name)}-${Date.now().toString().slice(-4)}`;
    if (!payload.sku) {
      payload.sku = `AUR-${Date.now().toString().slice(-6)}`;
    }

    const ratesMap = await getRatesMap();
    const pricing = calculateProductPricing(payload, ratesMap);

    const product = await Product.create({
      ...payload,
      computedPrice: pricing.computedPrice,
      compareAtPrice: pricing.compareAtPrice,
      priceBreakdown: pricing.priceBreakdown,
    });

    res.status(201).json({ product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function updateProduct(req, res) {
  try {
    const existing = await Product.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updatedData = { ...existing.toObject(), ...req.body };
    if (req.body.name && !req.body.slug) {
      updatedData.slug = existing.slug;
    }

    const ratesMap = await getRatesMap();
    const pricing = calculateProductPricing(updatedData, ratesMap);

    Object.assign(existing, req.body, {
      computedPrice: pricing.computedPrice,
      compareAtPrice: pricing.compareAtPrice,
      priceBreakdown: pricing.priceBreakdown,
    });

    await existing.save();
    res.json({ product: existing });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function deleteProduct(req, res) {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function applyBulkPricing(req, res) {
  try {
    const { category, discountPercent, makingChargeType, makingChargeValue } = req.body;
    const filter = category && category !== 'all' ? { category } : {};

    const updateFields = {};
    if (discountPercent !== undefined) updateFields.discountPercent = Number(discountPercent);
    if (makingChargeType) updateFields.makingChargeType = makingChargeType;
    if (makingChargeValue !== undefined) updateFields.makingChargeValue = Number(makingChargeValue);

    if (Object.keys(updateFields).length > 0) {
      await Product.updateMany(filter, { $set: updateFields });
    }

    const updatedCount = await recalculateProductsPricing(filter);
    res.json({ message: `Updated pricing for ${updatedCount} products`, updatedCount });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}
