import React, { useEffect, useState } from 'react';
import { Save, RefreshCw, Percent } from 'lucide-react';
import api from '../../api/client';
import { useStore } from '../../context/StoreContext';

export default function PricingRatesTab({ onUpdated }) {
  const { rates, categories, settings, refreshSite } = useStore();
  const [rateEdits, setRateEdits] = useState([]);
  const [bulkForm, setBulkForm] = useState({
    category: 'all',
    discountPercent: '',
    makingChargeType: '',
    makingChargeValue: '',
  });
  const [savingRates, setSavingRates] = useState(false);
  const [applyingBulk, setApplyingBulk] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setRateEdits(rates.map((r) => ({ ...r })));
  }, [rates]);

  const handleRateChange = (idx, field, val) => {
    setRateEdits((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: val } : r)));
  };

  const saveRates = async (e) => {
    e.preventDefault();
    setSavingRates(true);
    setNotice('');
    try {
      const res = await api.put('/rates', { rates: rateEdits });
      setNotice(res.data.message);
      await refreshSite();
      if (onUpdated) onUpdated();
    } catch (err) {
      setNotice(err.response?.data?.message || 'Failed to update rates');
    } finally {
      setSavingRates(false);
    }
  };

  const applyBulkPricing = async (e) => {
    e.preventDefault();
    setApplyingBulk(true);
    setNotice('');
    try {
      const payload = { category: bulkForm.category };
      if (bulkForm.discountPercent !== '') payload.discountPercent = Number(bulkForm.discountPercent);
      if (bulkForm.makingChargeType) payload.makingChargeType = bulkForm.makingChargeType;
      if (bulkForm.makingChargeValue !== '') {
        payload.makingChargeValue = Number(bulkForm.makingChargeValue);
      }
      const res = await api.post('/products/bulk-pricing', payload);
      setNotice(res.data.message);
      if (onUpdated) onUpdated();
    } catch (err) {
      setNotice(err.response?.data?.message || 'Failed to apply bulk pricing');
    } finally {
      setApplyingBulk(false);
    }
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          {notice}
        </div>
      )}

      {/* Daily Metal Rates Form */}
      <form
        onSubmit={saveRates}
        className="bg-white rounded-3xl border border-[#ECE4D7] p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#141210]">
              Daily Bullion & Metal Rate Board
            </h2>
            <p className="text-sm text-[#6E655F]">
              Updating these per-gram rates automatically recalculates every dynamically priced
              product across the entire store.
            </p>
          </div>
          <button
            type="submit"
            disabled={savingRates}
            className="px-6 py-3 rounded-full bg-[#141210] hover:bg-[#C8A253] text-white text-sm font-semibold transition inline-flex items-center gap-2 self-start"
          >
            <RefreshCw className={`w-4 h-4 ${savingRates ? 'animate-spin' : ''}`} />
            {savingRates ? 'Recalculating...' : 'Save Rates & Recalculate'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rateEdits.map((rate, idx) => (
            <div
              key={rate.metalKey}
              className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E7DFD1] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif font-semibold text-[#141210]">{rate.label}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white border border-[#DED4C4] text-[#6E655F]">
                  {rate.purity}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#6E655F] mb-1">
                    Rate ({settings?.currencySymbol || '₹'}/g)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={rate.ratePerGram}
                    onChange={(e) => handleRateChange(idx, 'ratePerGram', Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#DED4C4] text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#6E655F] mb-1">
                    Trend
                  </label>
                  <select
                    value={rate.trend}
                    onChange={(e) => handleRateChange(idx, 'trend', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#DED4C4] text-sm"
                  >
                    <option value="up">Up</option>
                    <option value="down">Down</option>
                    <option value="stable">Stable</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </form>

      {/* Bulk Category Pricing & Discounts */}
      <form
        onSubmit={applyBulkPricing}
        className="bg-white rounded-3xl border border-[#ECE4D7] p-6 sm:p-8 space-y-5"
      >
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#141210] flex items-center gap-2">
            <Percent className="w-5 h-5 text-[#C8A253]" />
            Bulk Category Pricing & Discount Rules
          </h2>
          <p className="text-sm text-[#6E655F]">
            Apply a festive discount or adjust making charges across an entire jewellery category at
            once.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">Target Category</label>
            <select
              value={bulkForm.category}
              onChange={(e) => setBulkForm({ ...bulkForm, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">
              Set Discount % (optional)
            </label>
            <input
              type="number"
              min="0"
              max="80"
              placeholder="e.g. 10"
              value={bulkForm.discountPercent}
              onChange={(e) => setBulkForm({ ...bulkForm, discountPercent: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">
              Making Charge Type
            </label>
            <select
              value={bulkForm.makingChargeType}
              onChange={(e) => setBulkForm({ ...bulkForm, makingChargeType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
            >
              <option value="">Keep Unchanged</option>
              <option value="percentage">% of Metal Value</option>
              <option value="per_gram">Flat per Gram</option>
              <option value="flat">Flat Piece Charge</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">
              Making Charge Value
            </label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g. 12"
              value={bulkForm.makingChargeValue}
              onChange={(e) => setBulkForm({ ...bulkForm, makingChargeValue: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={applyingBulk}
          className="px-6 py-3 rounded-full bg-[#C8A253] hover:bg-[#9E7B34] text-[#141210] hover:text-white text-sm font-semibold transition inline-flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          {applyingBulk ? 'Applying...' : 'Apply Bulk Pricing Rule'}
        </button>
      </form>
    </div>
  );
}
