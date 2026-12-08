import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandCrest } from '../vectors/JewelleryVectors';

export default function Footer() {
  const { settings, categories } = useStore();

  return (
    <footer className="bg-[#141210] text-[#FAF7F2] pt-16 pb-10 border-t border-[#C8A253]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandCrest className="w-10 h-10" color={settings?.accentColor || '#C8A253'} />
              <div>
                <h3 className="font-serif text-xl font-semibold">
                  {settings?.storeName || 'Aurelia & Co.'}
                </h3>
                <p className="text-xs text-[#C8A253] tracking-wider uppercase">
                  {settings?.tagline || 'Fine Jewellery Atelier'}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#B7AEA4] leading-relaxed">
              Every jewel is hallmarked for certified purity and priced transparently against live daily bullion rates with itemized craftsmanship disclosures.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8A253] font-semibold mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D6CFC7]">
              <li>
                <Link to="/shop" className="hover:text-[#C8A253] transition">
                  All Fine Jewellery
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat._id || cat.slug}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="hover:text-[#C8A253] transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Management */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8A253] font-semibold mb-4">
              Atelier Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D6CFC7]">
              <li>
                <Link to="/shop?featured=true" className="hover:text-[#C8A253] transition">
                  Signature Showcase
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[#C8A253] transition">
                  Shopping Bag & Checkout
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#C8A253] transition">
                  Store Owner Admin Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8A253] font-semibold mb-4">
              Boutique Concierge
            </h4>
            <ul className="space-y-3 text-sm text-[#D6CFC7]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A253] shrink-0 mt-0.5" />
                <span>{settings?.address || '14 Heritage Walk, Kala Ghoda, Mumbai'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A253] shrink-0" />
                <span>{settings?.contactPhone || '+91 98200 45120'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A253] shrink-0" />
                <span>{settings?.contactEmail || 'concierge@aureliaatelier.com'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#91887E]">
          <p>
            © {new Date().getFullYear()} {settings?.storeName || 'Aurelia & Co.'} All rights reserved.
          </p>
          <p>BIS 916 HUID Hallmarked Gold • IGI Certified Natural Diamonds • Insured Vault Delivery</p>
        </div>
      </div>
    </footer>
  );
}
