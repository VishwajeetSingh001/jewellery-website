import React, { useMemo, useState } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';
import api from '../../api/client';
import { useStore } from '../../context/StoreContext';
import { formatCurrency, previewProductPricing } from '../../utils/formatters';

const PRESET_IMAGES = [
  '/images/ring-solitaire.jpg',
  '/images/ring-pave.jpg',
  '/images/necklace-heritage.jpg',
  '/images/necklace-pendant.jpg',
  '/images/earrings-drop.jpg',
  '/images/bracelet-cuff.jpg',
  '/images/bracelet-tennis.jpg',
  '/images/bridal-set.jpg',
];

export default function ProductFormModal({ product, onClose, onSaved }) {
  const { categories, ratesMap, settings } = useStore();
  const sym = settings?.currencySymbol || '₹';
  const code = settings?.currencyCode || 'INR';

  const [form, setForm] = useState(() => ({
    name: product?.name || '',
    sku: product?.sku || '',
    category: product?.category || categories[0]?.slug || 'rings',
    collectionTag: product?.collectionTag || 'Signature',
    occasion: product?.occasion || 'Everyday Luxury',
    description: product?.description || '',
    craftsmanshipNote: product?.craftsmanshipNote || '',
    images: product?.images?.length ? product.images : ['/images/ring-solitaire.jpg'],
    metalKey: product?.metalKey || 'gold_22k',
    metalTone: product?.metalTone || 'Yellow Gold',
    purity: product?.purity || '22K (916)',
    grossWeightGrams: product?.grossWeightGrams ?? 5,
    netWeightGrams: product?.netWeightGrams ?? 4.5,
    stoneDetails: {
      hasStone: product?.stoneDetails?.hasStone ?? false,
      stoneType: product?.stoneDetails?.stoneType || '',
      carat: product?.stoneDetails?.carat ?? 0,
      clarity: product?.stoneDetails?.clarity || '',
      cut: product?.stoneDetails?.cut || '',
      stonePrice: product?.stoneDetails?.stonePrice ?? 0,
    },
    pricingMode: product?.pricingMode || 'dynamic',
    makingChargeType: product?.makingChargeType || 'percentage',
    makingChargeValue: product?.makingChargeValue ?? 12,
    taxPercent: product?.taxPercent ?? 3,
    discountPercent: product?.discountPercent ?? 0,
    fixedPrice: product?.fixedPrice ?? 0,
    sizesText: (product?.sizes || ['Standard']).join(', '),
    hallmarkCert: product?.hallmarkCert || 'BIS 916 HUID Hallmarked',
    stock: product?.stock ?? 5,
    isFeatured: product?.isFeatured ?? false,
    isBestSeller: product?.isBestSeller ?? false,
    isActive: product?.isActive ?? true,
  }));

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const livePreview = useMemo(() => previewProductPricing(form, ratesMap), [form, ratesMap]);

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('images', f));
      const res = await api.post('/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm((prev) => ({
        ...prev,
        images: [...res.data.urls, ...prev.images.filter(Boolean)],
      }));
    } catch (err) {
      setError(err.response?.data?.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        grossWeightGrams: Number(form.grossWeightGrams),
        netWeightGrams: Number(form.netWeightGrams),
        makingChargeValue: Number(form.makingChargeValue),
        taxPercent: Number(form.taxPercent),
        discountPercent: Number(form.discountPercent),
        fixedPrice: Number(form.fixedPrice),
        stock: Number(form.stock),
        stoneDetails: {
          ...form.stoneDetails,
          carat: Number(form.stoneDetails.carat || 0),
          stonePrice: Number(form.stoneDetails.stonePrice || 0),
        },
        sizes: form.sizesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      delete payload.sizesText;

      if (product?._id) {
        await api.put(`/products/${product._id}`, payload);
      } else {
        await api.post('/products', payload);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="bg-[#FAF7F2] w-full max-w-4xl max-h-[92vh] rounded-3xl shadow-2xl border border-[#DFD4C2] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E7DFD1] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#141210]">
              {product?._id ? `Edit: ${product.name}` : 'Add New Jewellery Piece'}
            </h2>
            <p className="text-xs text-[#6E655F]">
              Configure metal weight, stone value, and dynamic or fixed pricing
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F3EDE2]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-sm">{error}</div>}

          {/* Basic Details */}
          <div className="bg-white rounded-2xl border border-[#ECE4D7] p-5 space-y-4">
            <h3 className="font-serif text-lg font-semibold">1. Piece Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">SKU</label>
                <input
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  placeholder="Auto-generated if blank"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                  Collection Tag
                </label>
                <input
                  type="text"
                  value={form.collectionTag}
                  onChange={(e) => setForm({ ...form, collectionTag: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                Description *
              </label>
              <textarea
                rows={2}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
              />
            </div>

            {/* Image Selection & Upload */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#6E655F]">
                Product Imagery (Upload or Select Preset)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F3EDE2] hover:bg-[#C8A253] hover:text-white text-xs font-semibold cursor-pointer transition">
                  <Upload className="w-4 h-4" />
                  {uploading ? 'Uploading...' : 'Upload Image'}
                  <input type="file" multiple accept="image/*" onChange={handleUpload} className="hidden" />
                </label>
                <input
                  type="text"
                  value={form.images[0] || ''}
                  onChange={(e) => setForm({ ...form, images: [e.target.value] })}
                  placeholder="Or paste image URL / path"
                  className="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-[#DED4C4] text-xs"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pt-1">
                {PRESET_IMAGES.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setForm({ ...form, images: [img] })}
                    className={`w-12 h-12 rounded-lg overflow-hidden border-2 shrink-0 ${
                      form.images[0] === img ? 'border-[#C8A253]' : 'border-transparent opacity-65'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Metal & Stone */}
          <div className="bg-white rounded-2xl border border-[#ECE4D7] p-5 space-y-4">
            <h3 className="font-serif text-lg font-semibold">2. Metal, Weight & Gemstone Specs</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">Metal Rate</label>
                <select
                  value={form.metalKey}
                  onChange={(e) => setForm({ ...form, metalKey: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                >
                  <option value="gold_24k">24K Gold</option>
                  <option value="gold_22k">22K Gold</option>
                  <option value="gold_18k">18K Gold</option>
                  <option value="gold_14k">14K Gold</option>
                  <option value="platinum_950">950 Platinum</option>
                  <option value="silver_925">925 Silver</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">Tone</label>
                <select
                  value={form.metalTone}
                  onChange={(e) => setForm({ ...form, metalTone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                >
                  <option value="Yellow Gold">Yellow Gold</option>
                  <option value="Rose Gold">Rose Gold</option>
                  <option value="White Gold">White Gold</option>
                  <option value="Platinum">Platinum</option>
                  <option value="Sterling Silver">Sterling Silver</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                  Purity Label
                </label>
                <input
                  type="text"
                  value={form.purity}
                  onChange={(e) => setForm({ ...form, purity: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                  Net Weight (g) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={form.netWeightGrams}
                  onChange={(e) => setForm({ ...form, netWeightGrams: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#F3EDE2]">
              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.stoneDetails.hasStone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      stoneDetails: { ...form.stoneDetails, hasStone: e.target.checked },
                    })
                  }
                  className="accent-[#C8A253] w-4 h-4"
                />
                Includes Diamond or Gemstone
              </label>

              {form.stoneDetails.hasStone && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                  <input
                    type="text"
                    placeholder="Stone Type"
                    value={form.stoneDetails.stoneType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        stoneDetails: { ...form.stoneDetails, stoneType: e.target.value },
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                  />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Carat"
                    value={form.stoneDetails.carat}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        stoneDetails: { ...form.stoneDetails, carat: e.target.value },
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Clarity (e.g. VVS1)"
                    value={form.stoneDetails.clarity}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        stoneDetails: { ...form.stoneDetails, clarity: e.target.value },
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                  />
                  <input
                    type="number"
                    placeholder={`Stone Price (${sym})`}
                    value={form.stoneDetails.stonePrice}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        stoneDetails: { ...form.stoneDetails, stonePrice: e.target.value },
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Pricing Engine Controls */}
          <div className="bg-white rounded-2xl border border-[#C8A253]/50 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C8A253]" />
                3. Pricing Customization & Live Preview
              </h3>
              <div className="inline-flex rounded-full bg-[#F3EDE2] p-1">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, pricingMode: 'dynamic' })}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition ${
                    form.pricingMode === 'dynamic' ? 'bg-[#141210] text-white' : 'text-[#6E655F]'
                  }`}
                >
                  Dynamic Rate Formula
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, pricingMode: 'fixed' })}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition ${
                    form.pricingMode === 'fixed' ? 'bg-[#141210] text-white' : 'text-[#6E655F]'
                  }`}
                >
                  Fixed Price
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {form.pricingMode === 'dynamic' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Making Charge Type
                    </label>
                    <select
                      value={form.makingChargeType}
                      onChange={(e) => setForm({ ...form, makingChargeType: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    >
                      <option value="percentage">% of Metal Value</option>
                      <option value="per_gram">Flat per Gram</option>
                      <option value="flat">Flat Piece Charge</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Making Value
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={form.makingChargeValue}
                      onChange={(e) => setForm({ ...form, makingChargeValue: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    />
                  </div>
                </>
              ) : (
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                    Base Fixed Price ({sym})
                  </label>
                  <input
                    type="number"
                    value={form.fixedPrice}
                    onChange={(e) => setForm({ ...form, fixedPrice: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="90"
                  value={form.discountPercent}
                  onChange={(e) => setForm({ ...form, discountPercent: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E655F] mb-1">Tax / GST (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.taxPercent}
                  onChange={(e) => setForm({ ...form, taxPercent: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
                />
              </div>
            </div>

            {/* Live Simulated Price Strip */}
            <div className="p-4 rounded-xl bg-[#141210] text-[#FAF7F2] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#C9C0B5] space-x-3">
                <span>Metal: {formatCurrency(livePreview.metalValue, sym, code)}</span>
                <span>•</span>
                <span>Making: {formatCurrency(livePreview.makingCharges, sym, code)}</span>
                <span>•</span>
                <span>Stone: {formatCurrency(livePreview.stoneValue, sym, code)}</span>
                <span>•</span>
                <span>Tax: {formatCurrency(livePreview.taxAmount, sym, code)}</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] uppercase tracking-wider text-[#C8A253] block">
                  Calculated Customer Price
                </span>
                <span className="font-serif text-xl font-semibold">
                  {formatCurrency(livePreview.finalPrice, sym, code)}
                </span>
              </div>
            </div>
          </div>

          {/* Inventory & Flags */}
          <div className="bg-white rounded-2xl border border-[#ECE4D7] p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                Sizes (comma-separated)
              </label>
              <input
                type="text"
                value={form.sizesText}
                onChange={(e) => setForm({ ...form, sizesText: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E655F] mb-1">Stock Qty</label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-4 pt-3 sm:pt-5 text-sm">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  className="accent-[#C8A253]"
                />
                Featured
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isBestSeller}
                  onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })}
                  className="accent-[#C8A253]"
                />
                Bestseller
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="accent-[#C8A253]"
                />
                Visible
              </label>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full border border-[#D4C8B4] text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-2.5 rounded-full bg-[#141210] hover:bg-[#C8A253] text-white text-sm font-semibold transition disabled:opacity-50"
            >
              {saving ? 'Saving...' : product?._id ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
