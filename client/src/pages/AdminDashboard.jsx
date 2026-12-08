import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Package,
  Coins,
  LayoutTemplate,
  ShoppingBag,
  FolderTree,
  LogOut,
  Lock,
} from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/formatters';
import ProductFormModal from '../components/admin/ProductFormModal';
import PricingRatesTab from '../components/admin/PricingRatesTab';
import SectionCustomizerTab from '../components/admin/SectionCustomizerTab';
import CategoriesTab from '../components/admin/CategoriesTab';
import OrdersTab from '../components/admin/OrdersTab';
import { BrandCrest } from '../components/vectors/JewelleryVectors';

export default function AdminDashboard() {
  const { user, isAdmin, login, logout, loading } = useAuth();
  const { settings } = useStore();
  const sym = settings?.currencySymbol || '₹';
  const code = settings?.currencyCode || 'INR';

  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Login form state
  const [email, setEmail] = useState('admin@aurelia.com');
  const [password, setPassword] = useState('admin123');
  const [authError, setAuthError] = useState('');

  const loadProducts = useCallback(() => {
    api
      .get('/products?includeInactive=true&limit=100')
      .then((res) => setProducts(res.data.products || []))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadProducts();
    }
  }, [isAdmin, loadProducts]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const loggedIn = await login(email, password);
      if (loggedIn.role !== 'admin') {
        setAuthError('This account does not have store admin access.');
      }
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Login failed');
    }
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Remove "${name}" from the catalog?`)) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-[#C8A253] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 sm:py-24">
        <div className="bg-white rounded-3xl border border-[#E7DFD1] p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <BrandCrest className="w-12 h-12 mx-auto" />
            <h1 className="font-serif text-3xl font-semibold text-[#141210]">
              Atelier Admin Studio
            </h1>
            <p className="text-sm text-[#6E655F]">
              Sign in to manage products, daily metal rates, pricing rules, and website sections.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#6E655F] mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E655F] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#DED4C4] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#141210] hover:bg-[#C8A253] text-white text-sm font-semibold transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Enter Admin Studio
            </button>
          </form>

          <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#ECE4D7] text-xs text-[#6E655F]">
            <strong>Seeded Demo Admin:</strong> <code>admin@aurelia.com</code> /{' '}
            <code>admin123</code>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Studio Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7DFD1]">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B34] font-semibold">
            Store Owner Portal
          </p>
          <h1 className="font-serif text-3xl font-semibold text-[#141210]">
            {settings?.storeName || 'Aurelia & Co.'} — Admin Studio
          </h1>
          <p className="text-sm text-[#6E655F]">Signed in as {user?.email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DED4C4] bg-white hover:bg-[#F3EDE2] text-xs font-semibold self-start"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'categories', label: 'Categories', icon: FolderTree },
          { id: 'pricing', label: 'Metal Rates & Pricing', icon: Coins },
          { id: 'sections', label: 'Sections & Branding', icon: LayoutTemplate },
          { id: 'orders', label: 'Orders & Inquiries', icon: ShoppingBag },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2 transition ${
                active
                  ? 'bg-[#141210] text-white shadow-sm'
                  : 'bg-white border border-[#E7DFD1] text-[#3B3530] hover:border-[#C8A253]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#C8A253]" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {tab === 'products' && (
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <h2 className="font-serif text-2xl font-semibold">Jewellery Catalog</h2>
            <button
              type="button"
              onClick={() => {
                setEditingProduct(null);
                setModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-full bg-[#C8A253] hover:bg-[#9E7B34] text-[#141210] hover:text-white text-sm font-semibold transition inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Jewellery Piece
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((prod) => (
              <div
                key={prod._id}
                className="bg-white rounded-2xl border border-[#ECE4D7] p-4 flex flex-col justify-between gap-4"
              >
                <div className="flex gap-4">
                  <img
                    src={prod.images?.[0] || '/images/ring-solitaire.jpg'}
                    alt={prod.name}
                    className="w-20 h-20 rounded-xl object-cover bg-[#F3EDE2] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#9E7B34] font-semibold">
                      <span>{prod.category}</span>
                      <span>•</span>
                      <span>{prod.sku}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#141210] line-clamp-1">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-[#6E655F]">
                      {prod.purity} • {prod.netWeightGrams}g • {prod.pricingMode}
                    </p>
                    <p className="text-base font-semibold text-[#141210] mt-1">
                      {formatCurrency(prod.computedPrice, sym, code)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#F3EDE2]">
                  <span
                    className={`text-xs font-medium ${
                      prod.isActive ? 'text-emerald-700' : 'text-[#8E837A]'
                    }`}
                  >
                    {prod.isActive ? `In Stock (${prod.stock})` : 'Hidden'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(prod);
                        setModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE2] text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod._id, prod.name)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      aria-label="Delete product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'categories' && <CategoriesTab />}
      {tab === 'pricing' && <PricingRatesTab onUpdated={loadProducts} />}
      {tab === 'sections' && <SectionCustomizerTab />}
      {tab === 'orders' && <OrdersTab />}

      {modalOpen && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => setModalOpen(false)}
          onSaved={() => {
            setModalOpen(false);
            loadProducts();
          }}
        />
      )}
    </div>
  );
}
