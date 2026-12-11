import React, { useState, useMemo } from 'react';
import { SafeImage } from './SafeImage';
import { ProductCard } from './ProductCard';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';
import {
  ArrowLeft,
  Sparkles,
  Shield,
  Coins,
  Compass,
  SlidersHorizontal
} from 'lucide-react';

const SECTIONS = [
  {
    id: 'zodiac',
    number: '01',
    title: 'Zodiac Bracelets',
    badge: '₹599 · All 12 Rashi Signs',
    description:
      'Personalized 8 mm natural gemstone bracelets crafted for every Zodiac sign—hand-selected to balance planetary energies, clarity, and daily confidence.',
    icon: Compass,
    accentBg: 'bg-[#F4F1F8]',
    accentBorder: 'border-[#E5DEEE]',
    accentText: 'text-[#57324F]'
  },
  {
    id: 'money-attraction',
    number: '02',
    title: 'Money Attraction Bracelets',
    subSectionTitle: 'Pyrite Stones, Tortoise & Vastu Frames',
    badge: 'Abundance & Pyrite Collection',
    description:
      'Dhan Akarshan bracelets crafted with Citrine, Golden Pyrite, Green Aventurine & Tiger Eye—paired with Natural Raw Pyrite clusters, Sacred Pyrite Tortoise, and 19×19 cm Pyrite Vastu Frames.',
    icon: Coins,
    accentBg: 'bg-[#FBF5E6]',
    accentBorder: 'border-[#EADCC8]',
    accentText: 'text-[#8C6422]'
  },
  {
    id: 'protection',
    number: '03',
    title: 'Protection Bracelets',
    badge: 'Suraksha Kavach & Aura Shield',
    description:
      'Powerful grounding and protective crystal bracelets uniting Black Obsidian, Hematite, Tiger Eye, Volcanic Lava Stone, Seven Chakra stones & Rose Quartz to shield against negativity and nazar.',
    icon: Shield,
    accentBg: 'bg-[#EBF2EB]',
    accentBorder: 'border-[#D7E4D7]',
    accentText: 'text-[#2D5A3C]'
  }
];

export const EnergyStonesPage = ({
  products = DEFAULT_PRODUCTS,
  onBackToHome,
  onAddToCart,
  onToggleWishlist,
  wishlistIds = [],
  onOpenQuickView,
  onSelectProduct
}) => {
  const [activeTab, setActiveTab] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const energyProducts = useMemo(() => {
    return (products || []).filter(
      (p) => p.category === 'energy-stones' && !p.isComingSoon && p.tag !== 'Coming Soon'
    );
  }, [products]);

  const sortItems = (list) => {
    if (sortBy === 'price-low') return [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sortBy === 'price-high') return [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
    if (sortBy === 'rating') return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  };

  const zodiacProducts = useMemo(
    () => sortItems(energyProducts.filter((p) => p.energySection === 'zodiac' || p.subcategory === 'Zodiac Bracelets')),
    [energyProducts, sortBy]
  );

  const moneyBracelets = useMemo(
    () => sortItems(energyProducts.filter((p) => p.subcategory === 'Money Attraction Bracelets')),
    [energyProducts, sortBy]
  );

  const pyriteDecorAndFrames = useMemo(
    () => sortItems(energyProducts.filter((p) => p.subcategory === 'Pyrite & Vastu Frames')),
    [energyProducts, sortBy]
  );

  const protectionProducts = useMemo(
    () => sortItems(energyProducts.filter((p) => p.energySection === 'protection' || p.subcategory === 'Protection Bracelets')),
    [energyProducts, sortBy]
  );

  const moneyTotalCount = moneyBracelets.length + pyriteDecorAndFrames.length;

  const tabs = [
    { id: 'all', label: 'All Energy Stones', count: energyProducts.length },
    { id: 'zodiac', label: '1. Zodiac Bracelets', count: zodiacProducts.length },
    { id: 'money-attraction', label: '2. Money Attraction & Pyrite', count: moneyTotalCount },
    { id: 'protection', label: '3. Protection Bracelets', count: protectionProducts.length }
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    const container = document.getElementById('energy-stones-catalog');
    if (container) {
      const y = container.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const renderProductGrid = (items, priorityCount = 0) => (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
      {items.map((product, idx) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlistIds.includes(product.id)}
          wishlistIds={wishlistIds}
          priority={idx < priorityCount}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          onOpenQuickView={onOpenQuickView}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );

  const renderSectionHeader = (section, count) => {
    const Icon = section.icon;
    return (
      <div className={`rounded-2xl p-5 sm:p-6 ${section.accentBg} border ${section.accentBorder} mb-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-[#57324F] text-[10px] font-manrope font-bold uppercase tracking-wider border border-[#EAE0CD]">
                <Icon className="w-3 h-3" />
                Section {section.number}
              </span>
              <span className={`text-[11px] font-manrope font-semibold ${section.accentText}`}>
                {section.badge}
              </span>
            </div>
            <h2 className="font-fraunces text-2xl sm:text-3xl font-semibold text-[#2C221E] leading-tight">
              {section.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4E46] font-manrope max-w-3xl leading-relaxed">
              {section.description}
            </p>
          </div>
          <div className="shrink-0 self-start sm:self-center">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-[#EAE0CD] text-xs font-manrope font-semibold text-[#2C221E] shadow-2xs">
              {count} {count === 1 ? 'Product' : 'Products'}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FDFAF5] pb-24 text-[#2C2623]">
      {/* ── Standard Category Hero Section ── */}
      <section
        className="relative w-full overflow-hidden bg-[#1C1715]"
        style={{ height: '100svh', minHeight: '100vh' }}
      >
        {/* Mobile Image */}
        <div className="block sm:hidden absolute inset-0 h-full w-full">
          <SafeImage
            src="/Outside images/energystones mobile view.webp"
            alt="Energy Stones & Bracelets"
            priority={true}
            dark={true}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover hero-image-crisp"
            style={{ objectPosition: 'center center' }}
          />
        </div>

        {/* Desktop Image */}
        <div className="hidden sm:block absolute inset-0 h-full w-full">
          <SafeImage
            src="/Outside images/braclet desktopview.webp"
            alt="Energy Stones & Bracelets"
            priority={true}
            dark={true}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover hero-image-crisp"
            style={{ objectPosition: 'center center' }}
          />
        </div>

        {/* Minimal Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30 pointer-events-none" />

        {/* Category Title — Centered in full viewport */}
        <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none" style={{ paddingTop: '70px' }}>
          <h1
            className="font-cinzel font-bold text-white tracking-wider uppercase text-center leading-tight"
            style={{
              fontSize: 'clamp(1.75rem, 8vw, 5rem)',
              textShadow: '0 4px 24px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,0.8)'
            }}
          >
            Energy Stones &amp; Bracelets
          </h1>
        </div>
      </section>

      {/* Back to Home Button Below Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#FBEAE5] text-[#57324F] font-manrope text-xs font-semibold rounded-xl border border-[#57324F]/25 shadow-xs transition-all active:scale-95 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#57324F] group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* ── Main Catalog: 3 Curated Sections ── */}
      <div id="energy-stones-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 font-manrope">
        {/* Section Tabs & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#EAE0CD]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <SlidersHorizontal className="w-4 h-4 text-[#57324F] shrink-0 mr-1" />
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-manrope font-semibold transition-all whitespace-nowrap border cursor-pointer ${
                    isActive
                      ? 'bg-[#57324F] text-white border-[#57324F] shadow-xs'
                      : 'bg-white text-[#4A3E39] border-[#EAE0CD] hover:border-[#57324F]/40 hover:bg-[#FBEAE5]/30'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#FAF7F2] text-[#8C7A70]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end lg:self-auto shrink-0">
            <span className="text-xs font-manrope font-semibold text-[#6B5E57] uppercase tracking-wider">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#EAE0CD] text-xs font-manrope font-semibold text-[#2C221E] px-3.5 py-2 rounded-[12px] shadow-xs focus:outline-none focus:border-[#57324F] cursor-pointer"
            >
              <option value="featured">Featured Order</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-8 space-y-16">
          {/* ── SECTION 1: ZODIAC BRACELETS ── */}
          {(activeTab === 'all' || activeTab === 'zodiac') && (
            <section id="section-zodiac-bracelets" className="scroll-mt-24">
              {renderSectionHeader(SECTIONS[0], zodiacProducts.length)}
              {renderProductGrid(zodiacProducts, 4)}
            </section>
          )}

          {/* ── SECTION 2: MONEY ATTRACTION BRACELETS & PYRITE FRAMES / TORTOISE / RAW PYRITE ── */}
          {(activeTab === 'all' || activeTab === 'money-attraction') && (
            <section id="section-money-attraction" className="scroll-mt-24">
              {renderSectionHeader(SECTIONS[1], moneyTotalCount)}

              <div className="space-y-10">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-fraunces text-lg sm:text-xl font-semibold text-[#2C221E] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#C29A5B]" />
                      <span>Wealth &amp; Money Attraction Bracelets</span>
                    </h3>
                    <span className="text-xs font-manrope text-[#8C7A70] font-medium">
                      {moneyBracelets.length} Bracelets
                    </span>
                  </div>
                  {renderProductGrid(moneyBracelets, activeTab === 'money-attraction' ? 4 : 0)}
                </div>

                {pyriteDecorAndFrames.length > 0 && (
                  <div className="pt-8 border-t border-[#EAE0CD]">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-fraunces text-lg sm:text-xl font-semibold text-[#2C221E] flex items-center gap-2">
                          <Coins className="w-4 h-4 text-[#C29A5B]" />
                          <span>Raw Pyrite, Pyrite Tortoise &amp; Vastu Pyrite Frames</span>
                        </h3>
                        <p className="text-xs text-[#6B5E57] font-manrope mt-0.5">
                          Energized Raw Pyrite cluster (₹499), Sacred Pyrite Tortoise (₹699) &amp; 19×19 cm Pyrite Vastu Frames (₹999).
                        </p>
                      </div>
                      <span className="text-xs font-manrope text-[#8C7A70] font-medium shrink-0">
                        {pyriteDecorAndFrames.length} Items
                      </span>
                    </div>
                    {renderProductGrid(pyriteDecorAndFrames)}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ── SECTION 3: PROTECTION BRACELETS ── */}
          {(activeTab === 'all' || activeTab === 'protection') && (
            <section id="section-protection-bracelets" className="scroll-mt-24">
              {renderSectionHeader(SECTIONS[2], protectionProducts.length)}
              {renderProductGrid(protectionProducts, activeTab === 'protection' ? 4 : 0)}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
