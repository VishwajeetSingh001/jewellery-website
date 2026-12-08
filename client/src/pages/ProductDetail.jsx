import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingBag, ShieldCheck, Sparkles, Scale } from 'lucide-react';
import api from '../api/client';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import PriceBreakdownCard from '../components/product/PriceBreakdownCard';
import { DiamondFacetDiagram } from '../components/vectors/JewelleryVectors';

export default function ProductDetail() {
  const { slug } = useParams();
  const { settings } = useStore();
  const { addItem, wishlist, toggleWishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [engraving, setEngraving] = useState('');

  useEffect(() => {
    setLoading(true);
    api
      .get(`/products/${slug}`)
      .then((res) => {
        const p = res.data.product;
        setProduct(p);
        setSelectedSize(p.sizes?.[0] || '');
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-[#C8A253] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl">Piece Not Found</h1>
        <Link to="/shop" className="inline-block px-6 py-2.5 rounded-full bg-[#141210] text-white text-sm">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : ['/images/ring-solitaire.jpg'];
  const isWishlisted = wishlist.includes(product._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-sm text-[#6E655F] hover:text-[#141210] mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Jewellery Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-[#E7DFD1] shadow-sm">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 ${
                    selectedImage === i ? 'border-[#C8A253]' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Specification Cards */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-white rounded-2xl border border-[#ECE4D7] p-4 text-center">
              <Scale className="w-5 h-5 text-[#C8A253] mx-auto mb-1" />
              <p className="text-[11px] uppercase tracking-wider text-[#8E837A]">Net Weight</p>
              <p className="font-semibold text-sm text-[#141210]">{product.netWeightGrams}g</p>
            </div>
            <div className="bg-white rounded-2xl border border-[#ECE4D7] p-4 text-center">
              <ShieldCheck className="w-5 h-5 text-[#C8A253] mx-auto mb-1" />
              <p className="text-[11px] uppercase tracking-wider text-[#8E837A]">Purity</p>
              <p className="font-semibold text-sm text-[#141210]">{product.purity}</p>
            </div>
            <div className="bg-white rounded-2xl border border-[#ECE4D7] p-4 text-center">
              <Sparkles className="w-5 h-5 text-[#C8A253] mx-auto mb-1" />
              <p className="text-[11px] uppercase tracking-wider text-[#8E837A]">Stone</p>
              <p className="font-semibold text-sm text-[#141210]">
                {product.stoneDetails?.hasStone ? `${product.stoneDetails.carat} ct` : 'Solid Metal'}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Info & Live Pricing */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#9E7B34] font-semibold">
              <span>{product.collectionTag}</span>
              <span>•</span>
              <span>SKU: {product.sku}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141210] mt-2">
              {product.name}
            </h1>
            <p className="text-sm text-[#6E655F] mt-1">
              {product.metalTone} • {product.hallmarkCert}
            </p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-serif text-3xl font-semibold text-[#141210]">
              {formatCurrency(
                product.computedPrice,
                settings?.currencySymbol,
                settings?.currencyCode
              )}
            </span>
            {product.compareAtPrice > product.computedPrice && (
              <span className="text-base text-[#9C9289] line-through">
                {formatCurrency(
                  product.compareAtPrice,
                  settings?.currencySymbol,
                  settings?.currencyCode
                )}
              </span>
            )}
            <span className="text-xs text-[#6E655F]">(Inclusive of all taxes)</span>
          </div>

          <p className="text-sm sm:text-base text-[#4A433D] leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector */}
          {product.sizes?.length > 0 && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#6E655F] font-semibold mb-2">
                Select Size / Length
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition ${
                      selectedSize === size
                        ? 'bg-[#141210] text-white border-[#141210]'
                        : 'bg-white text-[#141210] border-[#DED4C4] hover:border-[#C8A253]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom Engraving */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#6E655F] font-semibold mb-2">
              Complimentary Engraving / Custom Note (Optional)
            </label>
            <input
              type="text"
              maxLength={28}
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="e.g., A & R • 12.12.26"
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DED4C4] text-sm focus:outline-none focus:border-[#C8A253]"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={() => addItem(product, { selectedSize, engraving })}
              className="flex-1 py-4 px-6 rounded-full bg-[#141210] hover:bg-[#C8A253] text-white text-sm font-semibold tracking-wide transition flex items-center justify-center gap-2 shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Jewellery Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product._id)}
              className={`w-13 h-13 rounded-full border flex items-center justify-center transition ${
                isWishlisted
                  ? 'bg-[#141210] border-[#141210] text-[#C8A253]'
                  : 'bg-white border-[#DED4C4] text-[#141210] hover:border-[#C8A253]'
              }`}
              aria-label="Save to wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Live Transparent Price Breakdown */}
          <PriceBreakdownCard product={product} />

          {/* Gemstone & Craftsmanship Details */}
          {(product.stoneDetails?.hasStone || product.craftsmanshipNote) && (
            <div className="bg-white rounded-2xl border border-[#ECE4D7] p-5 flex items-center gap-5">
              <DiamondFacetDiagram className="w-16 h-16 shrink-0" />
              <div className="text-xs sm:text-sm text-[#59514B] space-y-1">
                {product.stoneDetails?.hasStone && (
                  <p>
                    <strong className="text-[#141210]">Stone Grading:</strong>{' '}
                    {product.stoneDetails.stoneType} • {product.stoneDetails.carat} ct •{' '}
                    {product.stoneDetails.clarity} ({product.stoneDetails.cut})
                  </p>
                )}
                {product.craftsmanshipNote && <p>{product.craftsmanshipNote}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
