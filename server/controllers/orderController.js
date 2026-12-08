import Order from '../models/Order.js';
import Product from '../models/Product.js';
import SiteSettings from '../models/SiteSettings.js';

export async function createOrder(req, res) {
  try {
    const { orderType = 'order', customer, items = [], promoCode = '', notes = '' } = req.body;

    if (!customer?.name || !customer?.email || !customer?.phone) {
      return res.status(400).json({ message: 'Customer name, email, and phone are required' });
    }

    let subtotal = 0;
    const verifiedItems = [];

    if (orderType === 'order') {
      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: 'Order must contain at least one item' });
      }

      for (const item of items) {
        const product = await Product.findById(item.productId).lean();
        if (!product) {
          return res.status(404).json({ message: `Product not found: ${item.name || item.productId}` });
        }
        const qty = Math.max(1, Number(item.quantity || 1));
        const unitPrice = product.computedPrice;
        subtotal += unitPrice * qty;

        verifiedItems.push({
          productId: product._id,
          name: product.name,
          sku: product.sku,
          image: product.images?.[0] || '',
          selectedSize: item.selectedSize || '',
          engraving: item.engraving || '',
          quantity: qty,
          unitPrice,
          priceBreakdown: product.priceBreakdown,
        });
      }
    }

    let promoDiscount = 0;
    let appliedCode = '';
    if (promoCode && subtotal > 0) {
      const settings = await SiteSettings.findOne({ singletonKey: 'default' }).lean();
      const matched = settings?.promoCodes?.find(
        (p) => p.isActive && p.code.toUpperCase() === promoCode.trim().toUpperCase()
      );
      if (matched) {
        appliedCode = matched.code;
        promoDiscount = Math.round((subtotal * matched.discountPercent) / 100);
      }
    }

    const total = Math.max(0, subtotal - promoDiscount);
    const orderNumber = `AUR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const order = await Order.create({
      orderNumber,
      orderType,
      customer,
      items: verifiedItems,
      promoCode: appliedCode,
      promoDiscount,
      subtotal,
      total,
      notes,
    });

    res.status(201).json({ order });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function listOrders(_req, res) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateOrderStatus(req, res) {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}
