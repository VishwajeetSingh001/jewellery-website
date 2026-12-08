import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, ShoppingBag, Heart, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { BrandCrest } from '../vectors/JewelleryVectors';

export default function Navbar() {
  const { settings, categories } = useStore();
  const { totalCount, wishlist, setIsDrawerOpen } = useCart();
  const { isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar (Customizable from Admin) */}
      {settings?.announcementEnabled && settings?.announcementText && (
        <div className="bg-[#141210] text-[#FAF7F2] text-xs sm:text-[13px] tracking-wide py-2 px-4 text-center border-b border-[#C8A253]/25">
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A253]" />
            <span>{settings.announcementText}</span>
          </span>
        </div>
      )}

      {/* Main Header */}
      <div className="bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E7DFD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-18 sm:h-20 flex items-center justify-between gap-4">
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#141210] hover:text-[#9E7B34] transition"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <BrandCrest
                className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-500 group-hover:rotate-12"
                color={settings?.accentColor || '#C8A253'}
              />
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#141210] leading-none">
                  {settings?.storeName || 'Aurelia & Co.'}
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#6E655F] mt-1 hidden sm:block">
                  Fine Jewellery Atelier
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium tracking-wide text-[#141210]">
              <Link to="/" className="hover:text-[#9E7B34] transition whitespace-nowrap">
                Home
              </Link>
              <Link to="/shop" className="hover:text-[#9E7B34] transition whitespace-nowrap">
                All Jewellery
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat._id || cat.slug}
                  to={`/shop?category=${cat.slug}`}
                  className="hover:text-[#9E7B34] transition whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C8A253]/50 bg-[#F3EDE2] text-[#141210] hover:bg-[#C8A253] hover:text-white transition text-xs uppercase tracking-wider whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {isAdmin ? 'Admin Studio' : 'Customize Store'}
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2 rounded-full hover:bg-[#F3EDE2] text-[#141210] transition"
                aria-label="Search jewellery"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to="/shop?wishlist=true"
                className="relative p-2 rounded-full hover:bg-[#F3EDE2] text-[#141210] transition hidden sm:inline-flex"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C8A253] text-white text-[10px] font-semibold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative p-2 rounded-full hover:bg-[#F3EDE2] text-[#141210] transition"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-[#141210] text-[#FAF7F2] text-[10px] font-semibold flex items-center justify-center">
                    {totalCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E7DFD1] bg-[#FAF7F2] py-3 px-4">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search solitaire rings, 22K gold, kundan, emerald, SKU..."
                className="flex-1 bg-white border border-[#DED4C4] rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#C8A253]"
                autoFocus
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E7DFD1]">
                <div className="flex items-center gap-2.5">
                  <BrandCrest className="w-8 h-8" color={settings?.accentColor || '#C8A253'} />
                  <span className="font-serif text-xl font-semibold">
                    {settings?.storeName || 'Aurelia & Co.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#F3EDE2]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSearch} className="mt-5 flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jewellery..."
                  className="flex-1 bg-white border border-[#DED4C4] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#C8A253]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-lg bg-[#141210] text-white text-sm"
                >
                  Go
                </button>
              </form>

              <div className="mt-6 flex flex-col gap-3 text-base font-medium">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[#EFE8DC] hover:text-[#9E7B34]"
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[#EFE8DC] hover:text-[#9E7B34]"
                >
                  All Jewellery
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat._id || cat.slug}
                    to={`/shop?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 border-b border-[#EFE8DC] hover:text-[#9E7B34]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#141210] text-[#FAF7F2] text-sm font-medium hover:bg-[#C8A253] transition"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Studio & Customizer
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
