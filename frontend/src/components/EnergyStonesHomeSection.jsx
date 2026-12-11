import React, { useState, useMemo } from 'react';
import { ArrowRight, Sparkles, Compass, Coins, Shield, Gem } from 'lucide-react';
import { ProductCard } from './ProductCard';

const FEATURED_IDS = [
  'energy-bracelet-money-magnet',
  'energy-bracelet-triple-protection',
  'energy-bracelet-golden-pyrite',
  'energy-pyrite-tortoise',
  'energy-raw-pyrite-stone',
  'energy-frame-7-horses-pyrite',
  'energy-frame-shree-yantra-pyrite',
  'energy-bracelet-seven-chakra',
];

export const EnergyStonesHomeSection = ({
  products = [],
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
  onOpenQuickView,
  onSelectProduct,
  onExploreEnergyStones,
}) => {
  const [activeFilter, setActiveFilter] = useState('featured');
  const [showAllInTab, setShowAllInTab] = useState(false);

  const energyProducts = useMemo(
    () =>
      (products || []).filter(
        (p) => p.category === 'energy-stones' && !p.isComingSoon && p.tag !== 'Coming Soon'
      ),
    [products]
  );

  const tabs = useMemo(
    () => [
      { id: 'featured', label: 'Featured Picks', icon: Sparkles },
      { id: 'zodiac', label: 'Zodiac Bracelets (₹599)', icon: Compass },
      { id: 'money', label: 'Money & Pyrite', icon: Coins },
      { id: 'protection', label: 'Protection (₹999)', icon: Shield },
      { id: 'frames-pyrite', label: 'Frames, Tortoise & Raw Pyrite', icon: Gem },
    ],
    []
  );

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'featured') {
      const picked = FEATURED_IDS.map((id) => energyProducts.find((p) => p.id === id)).filter(Boolean);
      return picked.length > 0 ? picked : energyProducts.slice(0, 8);
    }
    if (activeFilter === 'zodiac') {
      return energyProducts.filter(
        (p) => p.energySection === 'zodiac' || p.subcategory === 'Zodiac Bracelets'
      );
    }
    if (activeFilter === 'money') {
      return energyProducts.filter(
        (p) => p.energySection === 'money-attraction'
      );
    }
    if (activeFilter === 'protection') {
      return energyProducts.filter(
        (p) => p.energySection === 'protection' || p.subcategory === 'Protection Bracelets'
      );
    }
    if (activeFilter === 'frames-pyrite') {
      return energyProducts.filter((p) => p.subcategory === 'Pyrite & Vastu Frames');
    }
    return energyProducts;
  }, [activeFilter, energyProducts]);

  const visibleProducts = showAllInTab ? filteredProducts : filteredProducts.slice(0, 8);

  if (energyProducts.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-[#FDFAF5] border-y border-[#EAE2D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── E-Commerce Section Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBEAE5] border border-[#57324F]/15 text-[#57324F] text-[10px] sm:text-[11px] font-manrope font-bold uppercase tracking-[0.16em] mb-2.5">
              <Sparkles className="w-3 h-3" />
              <span>New Launch · Energy Stones &amp; Bracelets</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-fraunces font-semibold text-[#2A221E] leading-tight">
              Crystal Bracelets, Pyrite &amp; Vastu Frames
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#685951] font-manrope leading-relaxed">
              Shop all 12 Zodiac Bracelets (₹599), Money Attraction &amp; Protection Bracelets (₹999), Natural Raw Pyrite (₹499), Sacred Pyrite Tortoise (₹699) &amp; 19×19 cm Pyrite Vastu Frames (₹999).
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreEnergyStones}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-xl bg-[#57324F] hover:bg-[#42253C] text-white font-manrope text-xs font-semibold transition-all shadow-xs active:scale-95 cursor-pointer shrink-0"
          >
            <span>Shop All {energyProducts.length} Energy Items</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* ── Quick-Shop E-Commerce Category Tabs ── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7 scrollbar-none border-b border-[#EAE2D7]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveFilter(tab.id);
                  setShowAllInTab(false);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-manrope font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#57324F] text-white border-[#57324F] shadow-xs'
                    : 'bg-white text-[#4A3E39] border-[#EAE0CD] hover:border-[#57324F]/40 hover:bg-[#FBEAE5]/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── E-Commerce Product Grid ── */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {visibleProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
              wishlistIds={wishlistIds}
              onOpenQuickView={onOpenQuickView}
              priority={idx < 4}
            />
          ))}
        </div>

        {/* ── Expand / Explore Full Collection Actions ── */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
          {filteredProducts.length > 8 && !showAllInTab && (
            <button
              type="button"
              onClick={() => setShowAllInTab(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#FBEAE5]/50 text-[#57324F] border border-[#57324F]/30 font-manrope text-xs font-semibold transition-all cursor-pointer"
            >
              <span>Show All {filteredProducts.length} in This Section</span>
            </button>
          )}
          <button
            type="button"
            onClick={onExploreEnergyStones}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#57324F] text-[#57324F] hover:text-white border border-[#57324F]/30 font-manrope text-xs font-semibold transition-all shadow-2xs cursor-pointer group"
          >
            <span>Explore Zodiac, Money &amp; Protection Sections</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* ── 3-Pillar Quick Entry Strip (Zodiac / Money / Protection) ── */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {[
            {
              title: 'Zodiac Bracelets',
              meta: '12 Rashi Signs · ₹599',
              desc: 'Aries to Pisces natural 8 mm stone bracelets',
              filter: 'zodiac',
              bg: 'bg-[#F4F1F8]',
              border: 'border-[#E5DEEE]',
            },
            {
              title: 'Money Attraction & Pyrite',
              meta: 'Bracelets, Raw Pyrite, Tortoise & Frames',
              desc: 'From ₹499 · Money Magnet, Pyrite & 19×19 cm Frames',
              filter: 'money',
              bg: 'bg-[#FBF5E6]',
              border: 'border-[#EADCC8]',
            },
            {
              title: 'Protection Bracelets',
              meta: '5 Protective Shields · ₹999',
              desc: 'Triple Protection, Tiger Eye, Lava, 7 Chakra & Rose Quartz',
              filter: 'protection',
              bg: 'bg-[#EBF2EB]',
              border: 'border-[#D7E4D7]',
            },
          ].map((pillar) => (
            <button
              key={pillar.filter}
              type="button"
              onClick={() => {
                setActiveFilter(pillar.filter);
                setShowAllInTab(true);
              }}
              className={`text-left p-4 rounded-2xl ${pillar.bg} border ${pillar.border} hover:shadow-sm transition-all flex items-center justify-between gap-3 cursor-pointer group`}
            >
              <div>
                <p className="text-[10px] font-manrope font-bold uppercase tracking-wider text-[#57324F]">
                  {pillar.meta}
                </p>
                <h3 className="font-fraunces text-base font-semibold text-[#2A221E] mt-0.5">
                  {pillar.title}
                </h3>
                <p className="text-[11px] text-[#685951] font-manrope mt-0.5">
                  {pillar.desc}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-white text-[#57324F] border border-[#EAE0CD] flex items-center justify-center shrink-0 group-hover:bg-[#57324F] group-hover:text-white transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

