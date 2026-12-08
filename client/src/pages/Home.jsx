import React, { useEffect, useState } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import api from '../api/client';
import { useStore } from '../context/StoreContext';
import SectionRenderer from '../components/sections/SectionRenderer';

export default function Home() {
  const { sections, loading, apiError, refreshSite } = useStore();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get('/products?limit=20')
      .then((res) => setProducts(res.data.products || []))
      .catch((err) => console.error('Failed to load products:', err));
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-[#C8A253] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (apiError || sections.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-[#C8A253] mx-auto" />
        <h1 className="font-serif text-3xl font-semibold text-[#141210]">
          Storefront Connecting to Atelier API
        </h1>
        <p className="text-sm text-[#6E655F]">
          {apiError || 'No visible homepage sections are configured yet.'}
        </p>
        <button
          type="button"
          onClick={refreshSite}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition"
        >
          <RefreshCw className="w-4 h-4" /> Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div>
      {sections.map((section) => (
        <SectionRenderer key={section._id || section.key} section={section} products={products} />
      ))}
    </div>
  );
}
