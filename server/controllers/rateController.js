import MetalRate from '../models/MetalRate.js';
import { recalculateProductsPricing } from '../utils/pricingEngine.js';

export async function getRates(_req, res) {
  try {
    const rates = await MetalRate.find().sort({ metalKey: 1 }).lean();
    res.json({ rates });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateRates(req, res) {
  try {
    const { rates } = req.body;
    if (!Array.isArray(rates)) {
      return res.status(400).json({ message: 'rates array is required' });
    }

    for (const item of rates) {
      if (!item.metalKey || item.ratePerGram === undefined) continue;
      await MetalRate.findOneAndUpdate(
        { metalKey: item.metalKey },
        {
          $set: {
            ratePerGram: Number(item.ratePerGram),
            trend: item.trend || 'stable',
            changePercent: Number(item.changePercent || 0),
          },
        },
        { new: true }
      );
    }

    const updatedProducts = await recalculateProductsPricing({ pricingMode: 'dynamic' });
    const freshRates = await MetalRate.find().sort({ metalKey: 1 }).lean();

    res.json({
      rates: freshRates,
      recalculatedProducts: updatedProducts,
      message: `Rates updated and ${updatedProducts} dynamic products recalculated.`,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}
