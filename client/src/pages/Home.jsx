import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { useStore } from '../context/StoreContext';
import SectionRenderer from '../components/sections/SectionRenderer';

export default function Home() {
  const { sections, loading } = useStore();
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

  return (
    <div>
      {sections.map((section) => (
        <SectionRenderer key={section._id || section.key} section={section} products={products} />
      ))}
    </div>
  );
}
