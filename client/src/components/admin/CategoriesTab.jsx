import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Save, FolderTree } from 'lucide-react';
import api from '../../api/client';
import { useStore } from '../../context/StoreContext';
import { CategoryVector } from '../vectors/JewelleryVectors';

const ICON_OPTIONS = ['ring', 'necklace', 'earrings', 'bracelet', 'bridal'];

export default function CategoriesTab() {
  const { refreshSite } = useStore();
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState({
    name: '',
    description: '',
    iconKey: 'ring',
    image: '/images/ring-solitaire.jpg',
    displayOrder: 6,
  });
  const [notice, setNotice] = useState('');

  const load = () => {
    api.get('/categories').then((res) => setCategories(res.data.categories || []));
  };

  useEffect(() => {
    load();
  }, []);

  const createCategory = async (e) => {
    e.preventDefault();
    setNotice('');
    await api.post('/categories', { ...newCat, isActive: true });
    setNewCat({
      name: '',
      description: '',
      iconKey: 'ring',
      image: '/images/ring-solitaire.jpg',
      displayOrder: categories.length + 2,
    });
    load();
    await refreshSite();
    setNotice('Category added and published to navigation.');
  };

  const updateCategory = async (cat) => {
    await api.put(`/categories/${cat._id}`, cat);
    await refreshSite();
    setNotice(`Saved "${cat.name}"`);
  };

  const deleteCategory = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    await api.delete(`/categories/${id}`);
    load();
    await refreshSite();
    setNotice(`Deleted "${name}"`);
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          {notice}
        </div>
      )}

      {/* Create New Category */}
      <form
        onSubmit={createCategory}
        className="bg-white rounded-3xl border border-[#ECE4D7] p-6 sm:p-8 space-y-4"
      >
        <h2 className="font-serif text-2xl font-semibold flex items-center gap-2">
          <FolderTree className="w-5 h-5 text-[#C8A253]" />
          Add Jewellery Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            required
            placeholder="Category Name (e.g. Pendants)"
            value={newCat.name}
            onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
          />
          <select
            value={newCat.iconKey}
            onChange={(e) => setNewCat({ ...newCat, iconKey: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
          >
            {ICON_OPTIONS.map((k) => (
              <option key={k} value={k}>
                Vector Icon: {k}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Image Path / URL"
            value={newCat.image}
            onChange={(e) => setNewCat({ ...newCat, image: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
          />
          <input
            type="number"
            placeholder="Order"
            value={newCat.displayOrder}
            onChange={(e) => setNewCat({ ...newCat, displayOrder: Number(e.target.value) })}
            className="px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Short description..."
            value={newCat.description}
            onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
          />
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#C8A253] hover:bg-[#9E7B34] text-[#141210] hover:text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            <Plus className="w-4 h-4" /> Add Category
          </button>
        </div>
      </form>

      {/* Existing Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat, idx) => (
          <div
            key={cat._id}
            className="bg-white rounded-2xl border border-[#ECE4D7] p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CategoryVector iconKey={cat.iconKey} className="w-7 h-7 text-[#C8A253]" />
                <div>
                  <p className="font-serif text-lg font-semibold">{cat.name}</p>
                  <p className="text-xs text-[#8E837A]">/{cat.slug}</p>
                </div>
              </div>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={cat.isActive}
                  onChange={(e) =>
                    setCategories((prev) =>
                      prev.map((c, i) => (i === idx ? { ...c, isActive: e.target.checked } : c))
                    )
                  }
                  className="accent-[#C8A253]"
                />
                Visible
              </label>
            </div>
            <input
              type="text"
              value={cat.name}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c, i) => (i === idx ? { ...c, name: e.target.value } : c))
                )
              }
              className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
            />
            <input
              type="text"
              value={cat.description || ''}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c, i) => (i === idx ? { ...c, description: e.target.value } : c))
                )
              }
              className="w-full px-3 py-2 rounded-xl border border-[#DED4C4] text-sm"
            />
            <div className="flex justify-between items-center pt-1">
              <button
                type="button"
                onClick={() => updateCategory(cat)}
                className="px-4 py-1.5 rounded-full bg-[#141210] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#C8A253] transition"
              >
                <Save className="w-3.5 h-3.5" /> Save
              </button>
              <button
                type="button"
                onClick={() => deleteCategory(cat._id, cat.name)}
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                aria-label="Delete category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
