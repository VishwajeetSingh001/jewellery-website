import mongoose from 'mongoose';

const metalRateSchema = new mongoose.Schema(
  {
    metalKey: {
      type: String,
      required: true,
      unique: true,
      enum: ['gold_24k', 'gold_22k', 'gold_18k', 'gold_14k', 'silver_925', 'platinum_950'],
    },
    label: { type: String, required: true },
    purity: { type: String, required: true },
    ratePerGram: { type: Number, required: true, min: 0 },
    unit: { type: String, default: 'g' },
    trend: { type: String, enum: ['up', 'down', 'stable'], default: 'stable' },
    changePercent: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('MetalRate', metalRateSchema);
