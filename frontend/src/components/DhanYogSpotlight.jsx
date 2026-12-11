import React, { useState } from 'react';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  Star,
  Check,
  ArrowRight,
  ShieldCheck,
  Gem
} from 'lucide-react';
import { ProductImage } from './ProductImage';

const FIVE_CRYSTALS = [
  { name: 'Citrine', role: 'Wealth & Abundance', dot: 'bg-amber-400' },
  { name: 'Raw Pyrite', role: 'Prosperity & Confidence', dot: 'bg-yellow-600' },
  { name: 'Green Aventurine', role: 'Luck & Opportunities', dot: 'bg-emerald-500' },
  { name: 'Tiger Eye', role: 'Courage & Focus', dot: 'bg-amber-800' },
  { name: 'Clear Quartz', role: 'Clarity & Amplification', dot: 'bg-slate-200 border border-slate-300' },
];

export const DhanYogSpotlight = ({
  product,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  if (!product) return null;

  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [justAdded, setJustAdded] = useState(false);

  const currentPrice = product.weightVariants?.[0]?.price || product.price || 999;
  const originalPrice = product.weightVariants?.[0]?.originalPrice || product.originalPrice || 1999;
  const discountPercent =
    originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : null;

  const handleAdd = () => {
    if (!onAddToCart) return;
    const defaultVar = product.weightVariants?.[0];
    const itemToAdd = defaultVar
      ? {
          ...product,
          id: `${product.id}-${defaultVar.weight.replace(/\s+/g, '')}`,
          name: `${product.name} (${defaultVar.weight})`,
          price: defaultVar.price,
          originalPrice: defaultVar.originalPrice,
          selectedWeight: defaultVar.weight,
        }
      : product;

    onAddToCart(itemToAdd, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FDFAF5] border-t border-[#EAE2D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Outer Luxury Feature Card */}
        <div className="rounded-3xl bg-white border border-[#EAE0CD] shadow-[0_14px_40px_rgba(42,34,30,0.06)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* ── LEFT: Interactive Gallery ── */}
            <div className="lg:col-span-6 p-5 sm:p-8 bg-[#FAF7F2]/60 border-b lg:border-b-0 lg:border-r border-[#EAE0CD] flex flex-col justify-between gap-4">
              <div className="relative aspect-square rounded-2xl bg-white border border-[#EAE0CD] overflow-hidden shadow-xs">
                <ProductImage
                  src={activeImg}
                  alt={product.name}
                  artType={product.artType}
                  fitMode="contain"
                  aspect="aspect-square"
                  imageBackground="white"
                  priority={true}
                  className="w-full h-full p-4 sm:p-6"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />

                {/* Top Left Badges */}
                <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#57324F] text-white text-[10px] font-manrope font-bold uppercase tracking-wider shadow-xs">
                    <Sparkles className="w-3 h-3" />
                    Signature Special
                  </span>
                  {discountPercent && (
                    <span className="px-2.5 py-1 rounded-md bg-[#FAF7F2] text-[#57324F] border border-[#57324F]/25 text-[10px] font-manrope font-bold shadow-xs">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>

                {/* Top Right Wishlist */}
                {onToggleWishlist && (
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs border cursor-pointer ${
                      isWishlisted
                        ? 'bg-[#57324F] text-white border-[#57324F]'
                        : 'bg-white/95 text-[#2A221E] border-[#EAE0CD] hover:text-[#57324F]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                )}
              </div>

              {/* Thumbnail Strip */}
              {gallery.length > 1 && (
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
                  {gallery.slice(0, 8).map((img, idx) => {
                    const isSelected = activeImg === img;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImg(img)}
                        aria-label={`View image ${idx + 1} of ${product.name}`}
                        className={`aspect-square rounded-xl overflow-hidden border-2 bg-white p-0.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#57324F] ring-2 ring-[#57324F]/20 scale-105'
                            : 'border-[#EAE0CD] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} view ${idx + 1}`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ── RIGHT: Special Product Details & Checkout Actions ── */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBEAE5] text-[#57324F] text-[10px] font-manrope font-bold uppercase tracking-[0.16em]">
                    <Gem className="w-3 h-3" />
                    Featured Special Edition
                  </span>
                  <div className="inline-flex items-center gap-1.5 text-xs font-manrope font-semibold text-[#2A221E]">
                    <Star className="w-3.5 h-3.5 text-[#C29A5B] fill-current" />
                    <span>{product.rating || 4.98}</span>
                    <span className="text-[#8C7D75] font-normal">
                      ({product.reviewsCount || 82} reviews)
                    </span>
                  </div>
                </div>

                <h2 className="font-fraunces text-2xl sm:text-3xl font-semibold text-[#2A221E] leading-snug">
                  {product.name}
                </h2>

                <p className="text-xs sm:text-sm text-[#5C4E46] font-manrope leading-relaxed">
                  {product.description}
                </p>

                {/* Price Box */}
                <div className="flex flex-wrap items-baseline gap-3 pt-1">
                  <span className="text-3xl font-manrope font-bold text-[#2A221E]">
                    ₹{currentPrice.toLocaleString('en-IN')}
                  </span>
                  {originalPrice > currentPrice && (
                    <span className="text-base font-manrope text-[#8C7D75] line-through">
                      ₹{originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {originalPrice > currentPrice && (
                    <span className="text-xs font-manrope font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      Save ₹{(originalPrice - currentPrice).toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                {/* Five-Crystal Dhan Yog Breakdown */}
                <div className="pt-3 border-t border-[#F2ECE2]">
                  <p className="text-[11px] font-manrope font-bold uppercase tracking-[0.14em] text-[#57324F] mb-2.5">
                    5 Sacred Prosperity Crystals Inside
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {FIVE_CRYSTALS.map((c) => (
                      <div
                        key={c.name}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE0CD]/80"
                      >
                        <span className={`w-3 h-3 rounded-full shrink-0 ${c.dot}`} />
                        <div className="min-w-0">
                          <span className="text-xs font-manrope font-semibold text-[#2A221E] block leading-tight">
                            {c.name}
                          </span>
                          <span className="text-[10px] font-manrope text-[#7A6B5D] block truncate">
                            {c.role}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Specs Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    'Anti-Tarnish Silver Alloy',
                    '6 mm Natural Gemstones',
                    '20.5 cm Link Clasp',
                    'Free Shipping Above ₹999',
                  ].map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#EAE0CD] text-[11px] font-manrope font-medium text-[#4A3E39]"
                    >
                      <ShieldCheck className="w-3 h-3 text-[#57324F]" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#EAE0CD] flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 min-h-[48px] px-6 py-3 rounded-xl font-manrope text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer active:scale-98 ${
                    justAdded
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#57324F] hover:bg-[#42253C] text-white'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag · ₹{currentPrice.toLocaleString('en-IN')}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProduct && onSelectProduct(product)}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-[#FBEAE5]/50 text-[#57324F] border border-[#57324F]/30 font-manrope text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer group"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

