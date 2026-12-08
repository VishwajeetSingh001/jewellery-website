import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown, Minus, Star, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';
import {
  CategoryVector,
  DiamondFacetDiagram,
  FiligreeDivider,
  HallmarkSeal,
} from '../vectors/JewelleryVectors';
import ProductCard from '../product/ProductCard';
import api from '../../api/client';

export default function SectionRenderer({ section, products = [] }) {
  const { settings, rates, categories } = useStore();
  const sym = settings?.currencySymbol || '₹';
  const code = settings?.currencyCode || 'INR';

  switch (section.type) {
    case 'hero':
      return <HeroSection section={section} />;
    case 'metal_ticker':
      return <MetalTickerSection section={section} rates={rates} sym={sym} code={code} />;
    case 'categories':
      return <CategoriesSection section={section} categories={categories} />;
    case 'featured_products':
      return <FeaturedProductsSection section={section} products={products} />;
    case 'editorial_story':
      return <EditorialStorySection section={section} />;
    case 'promo_banner':
      return <PromoBannerSection section={section} />;
    case 'trust_badges':
      return <TrustBadgesSection section={section} />;
    case 'testimonials':
      return <TestimonialsSection section={section} />;
    case 'bespoke_cta':
      return <BespokeSection section={section} />;
    default:
      return null;
  }
}

function HeroSection({ section }) {
  const overlay = section.settings?.overlayOpacity ?? 45;
  return (
    <section className="relative min-h-[540px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#141210]">
      <img
        src={section.image || '/images/hero-atelier.jpg'}
        alt={section.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#141210]/90 via-[#141210]/65 to-transparent"
        style={{ opacity: Math.max(0.3, overlay / 50) }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl space-y-6">
          {section.subtitle && (
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-[#E5C67E] font-medium">
              <span className="w-8 h-px bg-[#C8A253]" />
              {section.subtitle}
            </p>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF7F2] leading-[1.1]">
            {section.title}
          </h1>
          <p className="text-base sm:text-lg text-[#E4DDD4] leading-relaxed max-w-xl">
            {section.body}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            {section.ctaText && (
              <Link
                to={section.ctaLink || '/shop'}
                className="px-7 py-3.5 rounded-full bg-[#C8A253] hover:bg-[#B28D3F] text-[#141210] font-semibold text-sm tracking-wide transition inline-flex items-center gap-2 shadow-lg"
              >
                {section.ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {section.secondaryCtaText && (
              <a
                href={section.secondaryCtaLink || '#bespoke'}
                className="px-7 py-3.5 rounded-full border border-[#FAF7F2]/40 text-[#FAF7F2] hover:bg-white/10 text-sm font-medium tracking-wide transition"
              >
                {section.secondaryCtaText}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetalTickerSection({ section, rates, sym, code }) {
  return (
    <section className="bg-[#141210] text-[#FAF7F2] border-y border-[#C8A253]/30 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="shrink-0">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A253] font-semibold">
            {section.title || 'Live Bullion Rates'}
          </p>
          <p className="text-xs text-[#A39A90]">{section.subtitle}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 flex-1">
          {rates.map((rate) => (
            <div
              key={rate.metalKey}
              className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 flex flex-col"
            >
              <div className="flex items-center justify-between text-[11px] text-[#C9C0B5]">
                <span>{rate.label.split(' ')[0]} {rate.purity}</span>
                {rate.trend === 'up' ? (
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                ) : rate.trend === 'down' ? (
                  <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
                ) : (
                  <Minus className="w-3.5 h-3.5 text-[#C8A253]" />
                )}
              </div>
              <span className="text-sm font-semibold text-[#FAF7F2] mt-0.5">
                {formatCurrency(rate.ratePerGram, sym, code)}
                <span className="text-[11px] font-normal text-[#A39A90]">/g</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection({ section, categories }) {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
            {section.subtitle}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210]">
            {section.title}
          </h2>
          <div className="flex justify-center pt-1">
            <FiligreeDivider className="w-56 h-5" />
          </div>
          {section.body && <p className="text-sm sm:text-base text-[#6E655F]">{section.body}</p>}
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat._id || cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="group relative bg-white rounded-2xl border border-[#ECE4D7] p-5 text-center hover:border-[#C8A253] hover:shadow-lg transition-all duration-300 flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border border-[#E7DFD1] mb-4 relative">
                <img
                  src={cat.image || '/images/ring-solitaire.jpg'}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CategoryVector
                iconKey={cat.iconKey}
                className="w-7 h-7 text-[#C8A253] mb-2 transition-transform group-hover:-translate-y-0.5"
              />
              <h3 className="font-serif text-lg font-medium text-[#141210] group-hover:text-[#9E7B34]">
                {cat.name}
              </h3>
              <p className="text-xs text-[#6E655F] mt-1 line-clamp-2">{cat.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProductsSection({ section, products }) {
  const limit = section.settings?.limit || 4;
  const filterMode = section.settings?.filterMode || 'featured';
  let filtered = products;
  if (filterMode === 'featured') {
    const f = products.filter((p) => p.isFeatured);
    filtered = f.length > 0 ? f : products;
  } else if (filterMode === 'bestseller') {
    const b = products.filter((p) => p.isBestSeller);
    filtered = b.length > 0 ? b : products;
  }
  const displayed = filtered.slice(0, limit);

  return (
    <section className="py-16 sm:py-20 bg-[#F3EDE2]/60 border-y border-[#E7DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
              {section.subtitle}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210]">
              {section.title}
            </h2>
            {section.body && <p className="text-sm text-[#6E655F] max-w-xl">{section.body}</p>}
          </div>
          {section.ctaText && (
            <Link
              to={section.ctaLink || '/shop'}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#141210] hover:text-[#9E7B34] border-b border-[#C8A253] pb-1 self-start sm:self-auto"
            >
              {section.ctaText}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayed.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialStorySection({ section }) {
  const imageRight = section.settings?.imagePosition === 'right';
  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className={`relative ${imageRight ? 'lg:order-2' : ''}`}>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#E7DFD1]">
              <img
                src={section.image || '/images/craftsmanship-atelier.jpg'}
                alt={section.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:flex absolute -bottom-6 -right-6 bg-[#141210] text-[#FAF7F2] p-5 rounded-2xl shadow-xl items-center gap-4 border border-[#C8A253]/40">
              <DiamondFacetDiagram className="w-14 h-14" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C8A253]">Precision Cut</p>
                <p className="font-serif text-lg">100% Certified Purity</p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
              {section.subtitle}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210] leading-tight">
              {section.title}
            </h2>
            <p className="text-base text-[#59514B] leading-relaxed">{section.body}</p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#ECE4D7]">
                <p className="font-serif text-2xl font-semibold text-[#C8A253]">916 HUID</p>
                <p className="text-xs text-[#6E655F] mt-1">Laser-hallmarked gold purity</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#ECE4D7]">
                <p className="font-serif text-2xl font-semibold text-[#C8A253]">Zero Hidden</p>
                <p className="text-xs text-[#6E655F] mt-1">Itemized live weight & charges</p>
              </div>
            </div>
            {section.ctaText && (
              <div className="pt-3">
                <Link
                  to={section.ctaLink || '/shop'}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition"
                >
                  {section.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function PromoBannerSection({ section }) {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden bg-[#141210] text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 items-center border border-[#C8A253]/35 shadow-xl">
        <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
          {section.settings?.promoBadge && (
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#C8A253]/20 border border-[#C8A253]/60 text-[#E5C67E] text-xs font-semibold tracking-widest uppercase">
              {section.settings.promoBadge}
            </span>
          )}
          <p className="text-xs uppercase tracking-[0.24em] text-[#C8A253]">{section.subtitle}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">{section.title}</h2>
          <p className="text-sm sm:text-base text-[#D6CFC7] max-w-xl">{section.body}</p>
          {section.ctaText && (
            <div className="pt-2">
              <Link
                to={section.ctaLink || '/shop'}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#C8A253] text-[#141210] font-semibold text-sm hover:bg-[#D9B76E] transition"
              >
                {section.ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
        <div className="lg:col-span-5 h-64 lg:h-full">
          <img
            src={section.image || '/images/bridal-set.jpg'}
            alt={section.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function TrustBadgesSection({ section }) {
  const badges = [
    {
      type: 'hallmark',
      title: 'BIS HUID Hallmarked',
      desc: 'Every gold jewel carries a laser-etched purity traceability code.',
    },
    {
      type: 'diamond',
      title: 'IGI & GIA Certified',
      desc: 'Independent laboratory grading for every solitaire & gemstone.',
    },
    {
      type: 'vault',
      title: 'Insured Vault Transit',
      desc: '100% transit-insured doorstep delivery in tamper-proof packaging.',
    },
    {
      type: 'exchange',
      title: 'Lifetime Buyback',
      desc: 'Transparent 100% prevailing gold value on upgrades & exchanges.',
    },
  ];

  return (
    <section className="py-16 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
            {section.subtitle}
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#141210]">{section.title}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((b) => (
            <div
              key={b.type}
              className="bg-white rounded-2xl border border-[#ECE4D7] p-6 text-center flex flex-col items-center space-y-3"
            >
              <HallmarkSeal type={b.type} className="w-16 h-16" />
              <h3 className="font-serif text-lg font-semibold text-[#141210]">{b.title}</h3>
              <p className="text-xs text-[#6E655F] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ section }) {
  const reviews = [
    {
      name: 'Ananya Deshmukh',
      city: 'Mumbai',
      text: 'Seeing the exact 22K rate, net weight, and making charge breakdown before purchasing gave me complete confidence.',
    },
    {
      name: 'Rohan & Meera Kapoor',
      city: 'New Delhi',
      text: 'Our custom oval solitaire ring was crafted in two weeks with IGI certification. The finish rivals legacy European houses.',
    },
    {
      name: 'Kavita Krishnan',
      city: 'Bengaluru',
      text: 'The bridal choker arrived in insured vault packaging and looked even more luminous in person than in the gallery.',
    },
  ];

  return (
    <section className="py-16 bg-[#F3EDE2]/60 border-t border-[#E7DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
            {section.subtitle}
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#141210]">{section.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white rounded-2xl border border-[#ECE4D7] p-6 space-y-4">
              <div className="flex gap-1 text-[#C8A253]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#4A433D] leading-relaxed italic">“{r.text}”</p>
              <div>
                <p className="font-serif font-semibold text-[#141210]">{r.name}</p>
                <p className="text-xs text-[#8E837A]">{r.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BespokeSection({ section }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const submitInquiry = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/orders', {
        orderType: 'bespoke_inquiry',
        customer: { name: form.name, email: form.email, phone: form.phone },
        notes: form.notes,
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', notes: '' });
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="bespoke" className="py-16 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#E5D9C5] p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[#9E7B34] font-semibold">
              {section.subtitle}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141210]">{section.title}</h2>
            <p className="text-sm text-[#59514B] leading-relaxed">{section.body}</p>
            <FiligreeDivider className="w-48 h-5" />
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-[#F3EDE2] text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <h3 className="font-serif text-xl font-semibold">Consultation Requested</h3>
              <p className="text-sm text-[#59514B]">
                Our lead gemologist will reach out within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={submitInquiry} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#DFD4C2] text-sm focus:outline-none focus:border-[#C8A253]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#DFD4C2] text-sm focus:outline-none focus:border-[#C8A253]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#DFD4C2] text-sm focus:outline-none focus:border-[#C8A253]"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Describe your vision (e.g., 22K bridal set, 1.5ct oval diamond ring, budget)..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#DFD4C2] text-sm focus:outline-none focus:border-[#C8A253]"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 rounded-full bg-[#141210] text-white text-sm font-medium hover:bg-[#C8A253] transition disabled:opacity-50"
              >
                {sending ? 'Sending...' : section.ctaText || 'Request Private Consultation'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
