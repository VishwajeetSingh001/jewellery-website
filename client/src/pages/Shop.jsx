import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import api from '../api/client';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/product/ProductCard';
import { FiligreeDivider } from '../components/vectors/JewelleryVectors';

function FilterSidebarContent({
  search,
  category,
  metalKey,
  metalTone,
  featuredOnly,
  categories,
  updateFilter,
  resetFilters,
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs uppercase tracking-widest text-[#8E837A] font-semibold mb-2">
          Search
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#8E837A] absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Ring, 22K, diamond..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-[#DED4C4] rounded-xl text-sm focus:outline-none focus:border-[#C8A253]"
          />
        </div>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-widest text-[#8E837A] font-semibold mb-2.5">
          Category
        </h4>
        <div className="flex flex-wrap lg:flex-col gap-1.5">
          <button
            type="button"
            onClick={() => updateFilter('category', 'all')}
            className={`text-left px-3 py-1.5 rounded-lg text-sm transition ${
              category === 'all'
                ? 'bg-[#141210] text-white font-medium'
                : 'hover:bg-[#EFE7DA] text-[#3B3530]'
            }`}
          >
            All Jewellery
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => updateFilter('category', c.slug)}
              className={`text-left px-3 py-1.5 rounded-lg text-sm transition ${
                category === c.slug
                  ? 'bg-[#141210] text-white font-medium'
                  : 'hover:bg-[#EFE7DA] text-[#3B3530]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-widest text-[#8E837A] font-semibold mb-2.5">
          Metal & Purity
        </h4>
        <select
          value={metalKey}
          onChange={(e) => updateFilter('metalKey', e.target.value)}
          className="w-full px-3 py-2 bg-white border border-[#DED4C4] rounded-xl text-sm focus:outline-none focus:border-[#C8A253]"
        >
          <option value="all">All Purities</option>
          <option value="gold_24k">24K Pure Gold (999)</option>
          <option value="gold_22k">22K Hallmark Gold (916)</option>
          <option value="gold_18k">18K Fine Gold (750)</option>
          <option value="gold_14k">14K Everyday Gold (585)</option>
          <option value="platinum_950">950 Platinum</option>
          <option value="silver_925">925 Sterling Silver</option>
        </select>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-widest text-[#8E837A] font-semibold mb-2.5">
          Metal Tone
        </h4>
        <select
          value={metalTone}
          onChange={(e) => updateFilter('metalTone', e.target.value)}
          className="w-full px-3 py-2 bg-white border border-[#DED4C4] rounded-xl text-sm focus:outline-none focus:border-[#C8A253]"
        >
          <option value="all">All Tones</option>
          <option value="Yellow Gold">Yellow Gold</option>
          <option value="Rose Gold">Rose Gold</option>
          <option value="White Gold">White Gold</option>
          <option value="Platinum">Platinum</option>
          <option value="Sterling Silver">Sterling Silver</option>
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm text-[#3B3530] cursor-pointer">
        <input
          type="checkbox"
          checked={featuredOnly}
          onChange={(e) => updateFilter('featured', e.target.checked ? 'true' : '')}
          className="accent-[#C8A253] w-4 h-4"
        />
        Signature Showcase Only
      </label>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full py-2 rounded-xl border border-[#D4C8B4] text-xs uppercase tracking-wider font-semibold text-[#6E655F] hover:bg-white transition"
      >
        Reset All Filters
      </button>
    </div>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories } = useStore();
  const { wishlist } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const category = searchParams.get('category') || 'all';
  const metalKey = searchParams.get('metalKey') || 'all';
  const metalTone = searchParams.get('metalTone') || 'all';
  const collectionTag = searchParams.get('collectionTag') || 'all';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'featured';
  const featuredOnly = searchParams.get('featured') === 'true';
  const wishlistOnly = searchParams.get('wishlist') === 'true';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (metalKey !== 'all') params.set('metalKey', metalKey);
    if (metalTone !== 'all') params.set('metalTone', metalTone);
    if (collectionTag !== 'all') params.set('collectionTag', collectionTag);
    if (featuredOnly) params.set('featured', 'true');
    if (search) params.set('search', search);
    if (sort) params.set('sort', sort);

    api
      .get(`/products?${params.toString()}`)
      .then((res) => setProducts(res.data.products || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [category, metalKey, metalTone, collectionTag, featuredOnly, search, sort]);

  const displayedProducts = useMemo(() => {
    if (!wishlistOnly) return products;
    return products.filter((p) => wishlist.includes(p._id));
  }, [products, wishlistOnly, wishlist]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  const resetFilters = () => setSearchParams({});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
        <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
          {wishlistOnly ? 'Saved Pieces' : 'Fine Jewellery Catalog'}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210]">
          {wishlistOnly ? 'Your Curated Wishlist' : 'The Atelier Collection'}
        </h1>
        <div className="flex justify-center pt-1">
          <FiligreeDivider className="w-52 h-5" />
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E7DFD1]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8CCBA] bg-white text-sm font-medium"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
          <p className="text-sm text-[#6E655F]">
            Showing <span className="font-semibold text-[#141210]">{displayedProducts.length}</span>{' '}
            pieces
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6E655F] uppercase tracking-wider hidden sm:inline">
            Sort:
          </span>
          <select
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="px-3.5 py-2 bg-white border border-[#DED4C4] rounded-full text-sm focus:outline-none focus:border-[#C8A253]"
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="weight_desc">Weight: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 bg-[#F5EFE5] rounded-2xl p-6 border border-[#E7DFD1]">
            <FilterSidebarContent
              search={search}
              category={category}
              metalKey={metalKey}
              metalTone={metalTone}
              featuredOnly={featuredOnly}
              categories={categories}
              updateFilter={updateFilter}
              resetFilters={resetFilters}
            />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-96 rounded-2xl bg-[#EFE8DC] animate-pulse" />
              ))}
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#ECE4D7] p-12 text-center space-y-3">
              <p className="font-serif text-2xl text-[#141210]">No matching pieces found</p>
              <p className="text-sm text-[#6E655F]">
                Try clearing a filter or exploring another metal purity.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#141210] text-white text-sm font-medium"
              >
                Show All Pieces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FAF7F2] h-full p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7DFD1]">
              <h3 className="font-serif text-xl font-semibold">Refine Selection</h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#EFE7DA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebarContent
              search={search}
              category={category}
              metalKey={metalKey}
              metalTone={metalTone}
              featuredOnly={featuredOnly}
              categories={categories}
              updateFilter={updateFilter}
              resetFilters={resetFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
}
