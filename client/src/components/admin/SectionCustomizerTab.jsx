import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown, Eye, EyeOff, Save, LayoutTemplate, Palette } from 'lucide-react';
import api from '../../api/client';
import { useStore } from '../../context/StoreContext';

export default function SectionCustomizerTab() {
  const { refreshSite } = useStore();
  const [sections, setSections] = useState([]);
  const [settingsForm, setSettingsForm] = useState({
    storeName: '',
    tagline: '',
    currencySymbol: '₹',
    currencyCode: 'INR',
    announcementEnabled: true,
    announcementText: '',
    accentColor: '#C8A253',
    contactEmail: '',
    contactPhone: '',
    address: '',
  });
  const [expandedKey, setExpandedKey] = useState('hero_main');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api.get('/site/admin').then((res) => {
      setSections(res.data.sections || []);
      if (res.data.settings) setSettingsForm(res.data.settings);
    });
  }, []);

  const moveSection = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reordered = copy.map((sec, idx) => ({ ...sec, order: idx + 1 }));
    setSections(reordered);
  };

  const updateSectionField = (idx, field, value) => {
    setSections((prev) => prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s)));
  };

  const updateSectionSetting = (idx, settingKey, value) => {
    setSections((prev) =>
      prev.map((s, i) =>
        i === idx ? { ...s, settings: { ...(s.settings || {}), [settingKey]: value } } : s
      )
    );
  };

  const saveAll = async () => {
    setSaving(true);
    setNotice('');
    try {
      await Promise.all([
        api.put('/site/settings', settingsForm),
        api.put('/site/sections', { sections }),
      ]);
      await refreshSite();
      setNotice('Storefront branding & homepage sections updated live!');
    } catch (err) {
      setNotice(err.response?.data?.message || 'Failed to save customization');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          {notice}
        </div>
      )}

      {/* Save Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl border border-[#ECE4D7] p-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#141210]">
            Website Sections & Storefront Customizer
          </h2>
          <p className="text-sm text-[#6E655F]">
            Reorder homepage blocks, toggle visibility, edit headlines, and customize brand identity.
          </p>
        </div>
        <button
          type="button"
          onClick={saveAll}
          disabled={saving}
          className="px-7 py-3 rounded-full bg-[#141210] hover:bg-[#C8A253] text-white text-sm font-semibold transition inline-flex items-center gap-2 self-start"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Publishing...' : 'Publish Changes Live'}
        </button>
      </div>

      {/* Store Branding & Currency */}
      <div className="bg-white rounded-3xl border border-[#ECE4D7] p-6 sm:p-8 space-y-5">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#C8A253]" />
          Brand Identity, Currency & Announcement Bar
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">Shop Name</label>
            <input
              type="text"
              value={settingsForm.storeName || ''}
              onChange={(e) => setSettingsForm({ ...settingsForm, storeName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">Tagline</label>
            <input
              type="text"
              value={settingsForm.tagline || ''}
              onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">
              Currency Symbol
            </label>
            <select
              value={settingsForm.currencySymbol || '₹'}
              onChange={(e) => {
                const sym = e.target.value;
                const codeMap = { '₹': 'INR', '$': 'USD', '€': 'EUR', '£': 'GBP', 'AED ': 'AED' };
                setSettingsForm({
                  ...settingsForm,
                  currencySymbol: sym,
                  currencyCode: codeMap[sym] || 'INR',
                });
              }}
              className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
            >
              <option value="₹">₹ (INR)</option>
              <option value="$">$ (USD)</option>
              <option value="€">€ (EUR)</option>
              <option value="£">£ (GBP)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">
              Crest Accent Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={settingsForm.accentColor || '#C8A253'}
                onChange={(e) => setSettingsForm({ ...settingsForm, accentColor: e.target.value })}
                className="w-10 h-9 rounded-lg border border-[#DED4C4] cursor-pointer"
              />
              <input
                type="text"
                value={settingsForm.accentColor || '#C8A253'}
                onChange={(e) => setSettingsForm({ ...settingsForm, accentColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded-xl border border-[#DED4C4] text-xs font-mono"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-9">
            <label className="block text-xs font-semibold text-[#6E655F] mb-1">
              Top Announcement Banner Text
            </label>
            <input
              type="text"
              value={settingsForm.announcementText || ''}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, announcementText: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
            />
          </div>
          <div className="lg:col-span-3 pb-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settingsForm.announcementEnabled)}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, announcementEnabled: e.target.checked })
                }
                className="accent-[#C8A253] w-4 h-4"
              />
              Show Announcement Bar
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Contact Email"
            value={settingsForm.contactEmail || ''}
            onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
          />
          <input
            type="text"
            placeholder="Contact Phone"
            value={settingsForm.contactPhone || ''}
            onChange={(e) => setSettingsForm({ ...settingsForm, contactPhone: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
          />
          <input
            type="text"
            placeholder="Boutique Address"
            value={settingsForm.address || ''}
            onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
          />
        </div>

        {/* Checkout Promo Codes */}
        <div className="pt-4 border-t border-[#F3EDE2] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs uppercase tracking-widest text-[#6E655F] font-semibold">
              Active Checkout Promo Codes
            </h4>
            <button
              type="button"
              onClick={() =>
                setSettingsForm({
                  ...settingsForm,
                  promoCodes: [
                    ...(settingsForm.promoCodes || []),
                    { code: 'FESTIVE15', discountPercent: 15, description: 'Festive Offer', isActive: true },
                  ],
                })
              }
              className="text-xs font-semibold text-[#9E7B34] hover:underline"
            >
              + Add Promo Code
            </button>
          </div>
          <div className="space-y-2">
            {(settingsForm.promoCodes || []).map((promo, pIdx) => (
              <div key={pIdx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={promo.code}
                  onChange={(e) => {
                    const next = [...(settingsForm.promoCodes || [])];
                    next[pIdx] = { ...next[pIdx], code: e.target.value.toUpperCase() };
                    setSettingsForm({ ...settingsForm, promoCodes: next });
                  }}
                  placeholder="CODE"
                  className="col-span-4 sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#DED4C4] text-xs font-mono uppercase"
                />
                <input
                  type="number"
                  min="1"
                  max="70"
                  value={promo.discountPercent}
                  onChange={(e) => {
                    const next = [...(settingsForm.promoCodes || [])];
                    next[pIdx] = { ...next[pIdx], discountPercent: Number(e.target.value) };
                    setSettingsForm({ ...settingsForm, promoCodes: next });
                  }}
                  placeholder="%"
                  className="col-span-3 sm:col-span-2 px-3 py-1.5 rounded-lg border border-[#DED4C4] text-xs"
                />
                <input
                  type="text"
                  value={promo.description || ''}
                  onChange={(e) => {
                    const next = [...(settingsForm.promoCodes || [])];
                    next[pIdx] = { ...next[pIdx], description: e.target.value };
                    setSettingsForm({ ...settingsForm, promoCodes: next });
                  }}
                  placeholder="Description"
                  className="col-span-5 sm:col-span-5 px-3 py-1.5 rounded-lg border border-[#DED4C4] text-xs"
                />
                <label className="col-span-12 sm:col-span-2 inline-flex items-center gap-1.5 text-xs">
                  <input
                    type="checkbox"
                    checked={promo.isActive}
                    onChange={(e) => {
                      const next = [...(settingsForm.promoCodes || [])];
                      next[pIdx] = { ...next[pIdx], isActive: e.target.checked };
                      setSettingsForm({ ...settingsForm, promoCodes: next });
                    }}
                    className="accent-[#C8A253]"
                  />
                  Active
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Order & Content Editor */}
      <div className="space-y-4">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2 px-1">
          <LayoutTemplate className="w-5 h-5 text-[#C8A253]" />
          Homepage Section Builder ({sections.length} Sections)
        </h3>

        {sections.map((sec, idx) => {
          const isOpen = expandedKey === sec.key;
          return (
            <div
              key={sec.key}
              className={`bg-white rounded-2xl border transition ${
                sec.isVisible ? 'border-[#E7DFD1]' : 'border-dashed border-[#D6CEC2] opacity-75'
              }`}
            >
              {/* Section Row Header */}
              <div className="p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? '' : sec.key)}
                  className="flex items-center gap-3 text-left flex-1 min-w-[200px]"
                >
                  <span className="w-7 h-7 rounded-full bg-[#F3EDE2] text-xs font-semibold flex items-center justify-center text-[#9E7B34]">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#141210]">{sec.label}</p>
                    <p className="text-xs text-[#8E837A]">
                      {sec.title || sec.type} • {sec.isVisible ? 'Visible on Home' : 'Hidden'}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    className="p-2 rounded-lg border border-[#ECE4D7] hover:bg-[#F3EDE2] disabled:opacity-35"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === sections.length - 1}
                    className="p-2 rounded-lg border border-[#ECE4D7] hover:bg-[#F3EDE2] disabled:opacity-35"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSectionField(idx, 'isVisible', !sec.isVisible)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border ${
                      sec.isVisible
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-[#F3EDE2] border-[#DED4C4] text-[#6E655F]'
                    }`}
                  >
                    {sec.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {sec.isVisible ? 'Visible' : 'Hidden'}
                  </button>
                </div>
              </div>

              {/* Expanded Editor */}
              {isOpen && (
                <div className="px-6 pb-6 pt-3 border-t border-[#F3EDE2] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Section Headline
                    </label>
                    <input
                      type="text"
                      value={sec.title || ''}
                      onChange={(e) => updateSectionField(idx, 'title', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Subtitle / Eyebrow
                    </label>
                    <input
                      type="text"
                      value={sec.subtitle || ''}
                      onChange={(e) => updateSectionField(idx, 'subtitle', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Body Copy
                    </label>
                    <textarea
                      rows={2}
                      value={sec.body || ''}
                      onChange={(e) => updateSectionField(idx, 'body', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Primary Button Text
                    </label>
                    <input
                      type="text"
                      value={sec.ctaText || ''}
                      onChange={(e) => updateSectionField(idx, 'ctaText', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                      Primary Button Link
                    </label>
                    <input
                      type="text"
                      value={sec.ctaLink || ''}
                      onChange={(e) => updateSectionField(idx, 'ctaLink', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                    />
                  </div>
                  {(sec.type === 'hero' || sec.type === 'editorial_story' || sec.type === 'promo_banner') && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                        Section Image Path / URL
                      </label>
                      <input
                        type="text"
                        value={sec.image || ''}
                        onChange={(e) => updateSectionField(idx, 'image', e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                      />
                    </div>
                  )}
                  {sec.type === 'featured_products' && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                          Max Pieces Shown
                        </label>
                        <input
                          type="number"
                          min="2"
                          max="12"
                          value={sec.settings?.limit || 4}
                          onChange={(e) =>
                            updateSectionSetting(idx, 'limit', Number(e.target.value))
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#6E655F] mb-1">
                          Display Filter
                        </label>
                        <select
                          value={sec.settings?.filterMode || 'featured'}
                          onChange={(e) =>
                            updateSectionSetting(idx, 'filterMode', e.target.value)
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-[#DED4C4] text-sm"
                        >
                          <option value="featured">Featured Pieces</option>
                          <option value="bestseller">Bestsellers</option>
                          <option value="all">Latest Catalog</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
