import React, { useState, useEffect, useRef } from 'react';
import { PRODUCTS, CATEGORIES } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { Bestsellers } from './components/Bestsellers';
import { BrandStory } from './components/BrandStory';
import { ValueProps } from './components/ValueProps';
import { MustTryProducts } from './components/MustTryProducts';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Toast } from './components/Toast';
import { CategoryPage } from './components/CategoryPage';
import { CorporateGiftingPage } from './components/CorporateGiftingPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { LenisProvider } from './components/LenisSmoothScroll';
import { MandirFeature } from './components/MandirFeature';
import { VisualGallery } from './components/VisualGallery';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MyOrdersPage } from './components/MyOrdersPage';
import { QuickTrackSection } from './components/QuickTrackSection';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { RefundPolicyPage } from './components/RefundPolicyPage';
import { TermsPage } from './components/TermsPage';
import { HomePageDecorations } from './components/HomePageDecorations';
import { AboutUsPage } from './components/AboutUsPage';
import { AllCollectionsPage } from './components/AllCollectionsPage';
import { LaunchBanner } from './components/LaunchBanner';
import { WelcomeOfferModal } from './components/WelcomeOfferModal';
import { EnergyStonesPage } from './components/EnergyStonesPage';
import { EnergyStonesHomeSection } from './components/EnergyStonesHomeSection';
import { DhanYogSpotlight } from './components/DhanYogSpotlight';
import { SEOHead } from './components/SEOHead';
import { JsonLd } from './components/JsonLd';

export function App() {
  // Page Routing & Active Category State
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'category' | 'gifting' | 'product' | 'support'
  const [selectedCategoryId, setSelectedCategoryId] = useState('incense');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Scroll Progress — direct DOM update (no setState = no re-render on every scroll)
  const progressBarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && progressBarRef.current) {
        const pct = Math.min(Math.max((window.scrollY / totalHeight) * 100, 0), 100);
        progressBarRef.current.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '120px 0px 120px 0px', // Triggers 120px before entering viewport for seamless mobile touch scrolling
      threshold: 0.01
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll('.smooth-reveal, .scroll-reveal, .scroll-reveal-up, .scroll-reveal-scale, .scroll-reveal-left, .scroll-reveal-right, .img-reveal-curtain, .img-reveal-scale, .stagger-grid-item, .typography-reveal, .heading-gold-line');
    elements.forEach((el) => observer.observe(el));

    // Mobile fallback timer: ensure all elements become visible
    const fallbackTimer = setTimeout(() => {
      elements.forEach((el) => el.classList.add('is-visible'));
    }, 1000);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [currentPage]);

  const categoryDetailsMap = {
    metalware: {
      id: 'metalware',
      title: 'Metalware Collection',
      name: 'Metalware Collection',
      image: '/Outside images/METALWARE.webp',
      mobileImage: '/Outside images/Metalwaremobile.webp',
      fallbackImage: '/assets/brasscover.png',
      mobilePosition: 'center center',
      desktopPosition: 'center center',
      description: 'Explore our complete artisanal collection of 100% solid brass and pure copper articles — handcrafted pooja bells, thali sets, kalash vessels, diyas, hawankunds, and panchpatra sets.'
    },
    incense: {
      id: 'incense',
      title: 'Incense & Dhoop',
      name: 'Incense & Dhoop',
      image: '/Outside images/incenseimagedesktop.webp',
      mobileImage: '/Outside images/incnesestickmobile.webp',
      fallbackImage: '/assets/Incense cover.webp',
      mobilePosition: 'center center',
      desktopPosition: 'center center',
      description: 'Explore our complete artisanal collection of 100% natural, charcoal-free agarbatti sticks, organic dhoop cones, dhoop sticks, and sambrani cups.'
    },
    brass: {
      id: 'brass',
      title: 'Brass Articles',
      name: 'Brass Articles',
      image: '/Outside images/brasshero.webp',
      mobileImage: '/Outside images/brassmobileview.webp',
      fallbackImage: '/assets/brasscover.png',
      // object-position: mobile shows bottom-center where items cluster; desktop shows full wide scene
      mobilePosition: 'center 70%',
      desktopPosition: 'center 55%',
      description: 'Discover heirloom-quality Moradabad virgin brass diyas, thalis, puja bells, kamandalam, and ritual camphor burners.'
    },
    copper: {
      id: 'copper',
      title: 'Copper Articles',
      name: 'Copper Articles',
      image: '/Outside images/copperhero.webp',
      mobileImage: '/Outside images/coppermobileview.webp',
      fallbackImage: '/assets/Copper cover.png',
      // Copper kalash is center-frame, keep centered on both
      mobilePosition: 'center 40%',
      desktopPosition: 'center 45%',
      description: 'Hand-hammered 99.6% certified pure copper water pitchers, tumblers, and sacred Panchapatra vessels.'
    },
    kits: {
      id: 'kits',
      title: 'Corporate & Bulk Gifting',
      name: 'Corporate & Bulk Gifting',
      image: '/Outside images/essentialhero.webp',
      mobileImage: '/Outside images/mandiressentialmobileview.webp',
      mobilePosition: 'center center',
      desktopPosition: 'center center',
      description: 'Auspicious festive hampers, wedding favor caskets, and corporate gift hampers.'
    },
    yantras: {
      id: 'yantras',
      title: 'Custom & Handcrafted',
      name: 'Custom & Handcrafted',
      image: '/assets/handcrafted cover.jpg',
      mobilePosition: 'center center',
      desktopPosition: 'center center',
      description: 'Bespoke 24K gold plated brass yantras and custom-engraved temple idols.'
    },
    vastu: {
      id: 'vastu',
      title: 'Vastu & Spiritual',
      name: 'Vastu & Spiritual',
      image: '/assets/luxmiyantra/laxmi1.png',
      // Yantra is a square design — center perfectly on both
      mobilePosition: 'center center',
      desktopPosition: 'center center',
      description: 'Consecrated 24K gold-plated Vastu Yantras, Mahalakshmi, Kuber, and crystal plaques for home & altar energy harmonization.'
    },
    'mandir-essentials': {
      id: 'mandir-essentials',
      title: 'Mandir Essentials',
      name: 'Mandir Essentials',
      image: '/pooja essentials.webp',
      mobileImage: '/Pooja esentials.webp',
      fallbackImage: '/assets/Rudraksh Mala/rudraksh mala 1.png',
      // Mandir image — key items in center, show slightly higher on mobile
      mobilePosition: 'center 35%',
      desktopPosition: 'center 40%',
      description: 'Sacred Himalayan Rudraksha, Sphatik, Vrindavan Tulsi, Vaijanti & Karungali Japa Malas, wooden chowkis, brass dhoopdani, and puja accessories.'
    },
    'energy-stones': {
      id: 'energy-stones',
      title: 'Energy Stones & Bracelets',
      name: 'Energy Stones & Bracelets',
      image: '/Outside images/braclet desktopview.webp',
      mobileImage: '/Outside images/energystones mobile view.webp',
      fallbackImage: '/assets/handcrafted cover.jpg',
      mobilePosition: 'center center',
      desktopPosition: 'center center',
      description: '100% Authentic Natural Gemstones, Orgone Healing Pyramids, Crystal Bracelets & Sacred Japa Malas — Consecrated & Energized for Specific Intentions.'
    }
  };

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('shraviko_cart');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('shraviko_wishlist');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('shraviko_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.warn('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('shraviko_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.warn('Failed to save wishlist to localStorage', e);
    }
  }, [wishlistIds]);

  // Promo Code State — WELCOME10 active by default for Launch Day
  const [appliedPromo, setAppliedPromo] = useState({ code: 'WELCOME10', discountPercent: 10 });

  // Modals & Drawers State
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Hero Video Slide Active — hides navbar when video is playing
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);

  // Toast Notification
  const [toast, setToast] = useState(null);

  const showToast = (title, message, type = 'success') => {
    setToast({ title, message, type });
  };

  // Cart Actions
  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: quantity,
          purity: product.purity,
          image: product.image,
          artType: product.artType
        }
      ];
    });

    setCartOpen(true);
    setToast(null);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(id);
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist Actions
  const handleToggleWishlist = (product) => {
    if (wishlistIds.includes(product.id)) {
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      showToast('Removed from Wishlist', `${product.name} removed from saved items.`, 'wishlist');
    } else {
      setWishlistIds((prev) => [...prev, product.id]);
      showToast('Saved to Wishlist', `${product.name} saved to your sacred wishlist.`, 'wishlist');
    }
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  // ── Client-Side URL Pathname Routing (Clean URLs) ────────────────
  useEffect(() => {
    const parseRoute = () => {
      // ── Hash-to-clean-URL redirect for backward compatibility ──
      const rawHash = window.location.hash;
      if (rawHash && rawHash.startsWith('#/')) {
        let cleanPath = rawHash.replace('#/', '/').replace(/\/$/, '') || '/';
        // Map old hash paths to new clean paths
        if (cleanPath === '/home') cleanPath = '/';
        else if (cleanPath === '/privacy-policy') cleanPath = '/privacy-policy';
        else if (cleanPath === '/refund-policy') cleanPath = '/refund-policy';
        else if (cleanPath === '/terms-and-conditions') cleanPath = '/terms-and-conditions';
        else if (cleanPath === '/track-order') cleanPath = '/track-order';
        window.history.replaceState(null, '', cleanPath);
      }

      const pathname = window.location.pathname.replace(/\/$/, '') || '/';
      const params = new URLSearchParams(window.location.search);

      // Route Validation Helpers
      const isCategorySlug = (slug) => {
        if (!slug) return false;
        const lower = slug.toLowerCase();
        if (lower === 'all-collections' || lower === 'all' || lower === 'gifting' || lower === 'corporate-gifting' || lower === 'energy-stones') return true;
        return CATEGORIES.some((c) => String(c.id).toLowerCase() === lower) || Boolean(categoryDetailsMap[lower]);
      };

      // 1. Strict Product Deep Link Validation & Redirect
      if (pathname.startsWith('/product/')) {
        const rawSlug = decodeURIComponent(pathname.replace('/product/', '').trim());
        if (rawSlug) {
          const prod = PRODUCTS.find((p) => String(p.id).toLowerCase() === rawSlug.toLowerCase() || (p.slug && String(p.slug).toLowerCase() === rawSlug.toLowerCase()));
          if (prod) {
            setSelectedProduct(prod);
            setCurrentPage('product');
            return;
          }
          // Mis-typed route: Category requested under /product/ -> Canonical redirect to /category/{slug}
          if (isCategorySlug(rawSlug)) {
            const cleanTarget = (rawSlug === 'all' || rawSlug === 'all-collections') ? '/all-collections' : `/category/${rawSlug}`;
            window.history.replaceState(null, '', cleanTarget);
            if (rawSlug === 'all-collections' || rawSlug === 'all') {
              setCurrentPage('all-collections');
            } else if (rawSlug === 'gifting' || rawSlug === 'corporate-gifting') {
              setCurrentPage('gifting');
            } else if (rawSlug === 'energy-stones') {
              setCurrentPage('energy-stones');
            } else {
              setSelectedCategoryId(rawSlug);
              setCurrentPage('category');
            }
            return;
          }
          // Neither product nor category -> Redirect to Home
          window.history.replaceState(null, '', '/');
          setCurrentPage('home');
          return;
        }
      }

      // 2. Strict Category / Collection Deep Link Validation & Redirect
      if (pathname.startsWith('/category/') || pathname.startsWith('/collections/')) {
        const rawSlug = decodeURIComponent(pathname.replace(/^\/(category|collections)\//, '').trim());
        if (rawSlug) {
          if (rawSlug === 'all-collections' || rawSlug === 'all') {
            if (pathname !== '/all-collections') {
              window.history.replaceState(null, '', '/all-collections');
            }
            setCurrentPage('all-collections');
            return;
          }
          if (isCategorySlug(rawSlug)) {
            setSelectedCategoryId(rawSlug);
            setCurrentPage('category');
            return;
          }
          // Mis-typed route: Product requested under /category/ -> Canonical redirect to /product/{slug}
          const prodMatch = PRODUCTS.find((p) => String(p.id).toLowerCase() === rawSlug.toLowerCase() || (p.slug && String(p.slug).toLowerCase() === rawSlug.toLowerCase()));
          if (prodMatch) {
            window.history.replaceState(null, '', `/product/${prodMatch.id}`);
            setSelectedProduct(prodMatch);
            setCurrentPage('product');
            return;
          }
          // Neither category nor product -> Redirect to Home
          window.history.replaceState(null, '', '/');
          setCurrentPage('home');
          return;
        }
      }

      if (pathname === '/gifting' || pathname === '/corporate-gifting') {
        setCurrentPage('gifting');
        return;
      }

      if (pathname === '/my-orders' || pathname === '/orders') {
        setCurrentPage('my-orders');
        return;
      }

      if (pathname === '/energy-stones') {
        setCurrentPage('energy-stones');
        return;
      }

      if (pathname === '/all-collections') {
        setCurrentPage('all-collections');
        return;
      }

      if (pathname === '/about' || pathname === '/about-us') {
        setCurrentPage('about');
        return;
      }

      if (pathname === '/privacy-policy' || pathname === '/policy/privacy') {
        setCurrentPage('privacy');
        return;
      }

      if (pathname === '/refund-policy' || pathname === '/policy/refund') {
        setCurrentPage('refund-policy');
        return;
      }

      if (pathname === '/terms-and-conditions' || pathname === '/terms' || pathname === '/policy/terms') {
        setCurrentPage('terms');
        return;
      }

      if (pathname === '/track-order') {
        setCurrentPage('support');
        return;
      }

      // Query Param Fallback
      const pParam = params.get('product');
      const cParam = params.get('category');
      if (pParam) {
        const prod = PRODUCTS.find((p) => String(p.id) === String(pParam));
        if (prod) {
          setSelectedProduct(prod);
          setCurrentPage('product');
          return;
        }
      }
      if (cParam) {
        setSelectedCategoryId(cParam);
        setCurrentPage('category');
        return;
      }

      if (pathname === '/') {
        setCurrentPage('home');
      }
    };

    parseRoute();
    window.addEventListener('popstate', parseRoute);
    return () => {
      window.removeEventListener('popstate', parseRoute);
    };
  }, []);

  // Navigation handlers for Multi-page view — Jump instantly to top (0,0)
  const resetScrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    resetScrollToTop();
  }, [currentPage, selectedProduct?.id, selectedCategoryId]);

  const handleSelectCategory = (catId) => {
    if (catId === 'all-collections') {
      setCurrentPage('all-collections');
      window.history.pushState(null, '', '/all-collections');
    } else if (catId === 'all') {
      setCurrentPage('home');
      window.history.pushState(null, '', '/');
    } else if (catId === 'energy-stones') {
      setCurrentPage('energy-stones');
      window.history.pushState(null, '', '/energy-stones');
    } else if (catId === 'kits' || catId === 'gifting') {
      setCurrentPage('gifting');
      setSelectedCategoryId('kits');
      window.history.pushState(null, '', '/gifting');
    } else {
      setSelectedCategoryId(catId);
      setCurrentPage('category');
      window.history.pushState(null, '', `/category/${catId}`);
    }
    resetScrollToTop();
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.history.pushState(null, '', `/product/${product.id}`);
    resetScrollToTop();
  };

  const handleGoHome = () => {
    setCurrentPage('home');
    window.history.pushState(null, '', '/');
    resetScrollToTop();
  };

  const handleGoSupport = () => {
    setCurrentPage('support');
    window.history.pushState(null, '', '/track-order');
    resetScrollToTop();
  };

  const handleGoPrivacy = () => {
    setCurrentPage('privacy');
    window.history.pushState(null, '', '/privacy-policy');
    resetScrollToTop();
  };

  const handleGoRefundPolicy = () => {
    setCurrentPage('refund-policy');
    window.history.pushState(null, '', '/refund-policy');
    resetScrollToTop();
  };

  const handleGoTerms = () => {
    setCurrentPage('terms');
    window.history.pushState(null, '', '/terms-and-conditions');
    resetScrollToTop();
  };

  const handleGoAbout = () => {
    setCurrentPage('about');
    window.history.pushState(null, '', '/about');
    resetScrollToTop();
  };

  return (
    <LenisProvider options={{ duration: 1.0, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true, syncTouch: true, touchMultiplier: 1.5 }}>
      <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#2C2623]">

        {/* Golden Top Scroll Progress Indicator */}
        <div ref={progressBarRef} className="scroll-progress-bar" style={{ width: '0%' }} />

        {/* Navigation */}
        <Navbar
          cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
          wishlistCount={wishlistIds.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          activeCategory={
            currentPage === 'home' ? 'all'
              : currentPage === 'all-collections' ? 'all-collections'
                : currentPage === 'energy-stones' ? 'energy-stones'
                  : currentPage === 'gifting' ? 'kits'
                    : currentPage === 'category' ? selectedCategoryId
                      : currentPage === 'product' ? selectedProduct?.category
                        : ''
          }
          onSelectCategory={handleSelectCategory}
          onGoHome={handleGoHome}
          onGoSupport={handleGoSupport}
          hideNavbar={currentPage === 'home' && heroVideoPlaying}
        />

        {/* Main Content Pages */}
        <main className={`flex-1 ${currentPage === 'home' ? '' : 'pt-20 sm:pt-24'}`}>
          {currentPage === 'terms' ? (
            /* Dedicated Terms & Conditions Page */
            <>
              <SEOHead
                title="Terms & Conditions | SHRAVIKO"
                description="Read the terms and conditions for purchasing from SHRAVIKO. Covers ordering, payments, shipping, and usage policies for our pooja essentials store."
                canonicalPath="/terms-and-conditions"
              />
              <TermsPage onBackToHome={handleGoHome} />
            </>
          ) : currentPage === 'privacy' ? (
            /* Dedicated Privacy Policy Page */
            <>
              <SEOHead
                title="Privacy Policy | SHRAVIKO"
                description="Learn how SHRAVIKO collects, uses, and protects your personal information. Our privacy policy covers data handling for our Indian pooja essentials store."
                canonicalPath="/privacy-policy"
              />
              <PrivacyPolicyPage onBackToHome={handleGoHome} />
            </>
          ) : currentPage === 'refund-policy' ? (
            /* Dedicated Refund & Cancellation Policy Page */
            <>
              <SEOHead
                title="Cancellation & Refund Policy | SHRAVIKO"
                description="SHRAVIKO cancellation and refund policy. Learn about returns, exchanges, and refund procedures for brass, copper, and pooja essential products."
                canonicalPath="/refund-policy"
              />
              <RefundPolicyPage onBackToHome={handleGoHome} />
            </>
          ) : currentPage === 'about' ? (
            /* Dedicated About Us Page */
            <>
              <SEOHead
                title="About SHRAVIKO — Our Story & Heritage"
                description="SHRAVIKO is a Udaipur-based brand specializing in handcrafted pooja essentials — pure brass, copper, Rudraksha malas, yantras, and spiritual accessories. Made in India with devotion."
                canonicalPath="/about"
              />
              <AboutUsPage onBackToHome={handleGoHome} />
            </>
          ) : currentPage === 'all-collections' ? (
            /* All Products — Category-wise listing */
            <>
              <SEOHead
                title="All Collections | SHRAVIKO — Premium Pooja Essentials"
                description="Browse all SHRAVIKO collections — brass articles, copper vessels, mandir essentials, yantras, Rudraksha malas, and vastu items. Handcrafted in India."
                canonicalPath="/all-collections"
              />
              <AllCollectionsPage
                products={PRODUCTS}
                categories={CATEGORIES}
                onBackToHome={handleGoHome}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
                onSelectProduct={handleSelectProduct}
                onSelectCategory={handleSelectCategory}
              />
            </>
          ) : currentPage === 'support' || currentPage === 'my-orders' ? (
            /* Dedicated My Orders & Returns Portal */
            <>
              <SEOHead
                title="My Orders & Tracking | SHRAVIKO"
                description="Track your SHRAVIKO orders, view order history, and manage returns. Fast order tracking for pooja essentials delivered across India."
                canonicalPath="/track-order"
              />
              <MyOrdersPage onBackToHome={handleGoHome} />
            </>
          ) : currentPage === 'product' ? (
            /* Dedicated Product Details Page View */
            <>
              {selectedProduct && (
                <SEOHead
                  title={selectedProduct.seoTitle || `${selectedProduct.name} | SHRAVIKO`}
                  description={selectedProduct.metaDescription || selectedProduct.shortDescription || selectedProduct.description?.substring(0, 160)}
                  canonicalPath={`/product/${selectedProduct.id}`}
                  ogImage={selectedProduct.image ? `https://shraviko.com${selectedProduct.image}` : undefined}
                  ogType="product"
                />
              )}
              <ProductDetailPage
                product={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onBackToCategory={(catId) => {
                  if (catId) {
                    handleSelectCategory(catId);
                  } else if (window.history && window.history.length > 1) {
                    window.history.back();
                  } else {
                    handleGoHome();
                  }
                }}
                onBackToHome={handleGoHome}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                isWishlisted={selectedProduct && wishlistIds.includes(selectedProduct.id)}
                wishlistIds={wishlistIds}
                showToast={showToast}
              />
            </>
          ) : currentPage === 'gifting' ? (
            /* Dedicated Corporate Gifting & Bulk Enquiry Page View */
            <>
              <SEOHead
                title="Corporate & Bulk Gifting | SHRAVIKO"
                description="Curated spiritual and lifestyle gifts for teams, clients, celebrations, and special occasions. Custom packaging, bulk orders, and personalization available."
                canonicalPath="/gifting"
              />
              <CorporateGiftingPage
                onBackToHome={handleGoHome}
                showToast={showToast}
              />
            </>
          ) : currentPage === 'energy-stones' ? (
            /* Dedicated Energy Stones & Accessories Collection Page View */
            <>
              <SEOHead
                title="Energy Stones & Crystal Bracelets | SHRAVIKO"
                description="100% Authentic Natural Gemstones, Orgone Healing Pyramids, Crystal Bracelets and Sacred Japa Malas — Consecrated and Energized for Specific Intentions."
                canonicalPath="/energy-stones"
              />
              <EnergyStonesPage
                products={PRODUCTS}
                onBackToHome={handleGoHome}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
                onOpenQuickView={(product) => setQuickViewProduct(product)}
                onSelectProduct={handleSelectProduct}
              />
            </>
          ) : currentPage === 'category' ? (
            /* Dedicated Category Page View */
            <>
              {(() => {
                const cat = categoryDetailsMap[selectedCategoryId] || { id: selectedCategoryId, title: selectedCategoryId, name: selectedCategoryId, description: 'Sacred collection' };
                return (
                  <>
                    <SEOHead
                      title={`${cat.name || cat.title} Collection | SHRAVIKO`}
                      description={cat.description || `Explore the SHRAVIKO ${cat.name} collection. Premium handcrafted pooja essentials made in India.`}
                      canonicalPath={`/category/${selectedCategoryId}`}
                    />
                    <JsonLd data={{
                      '@context': 'https://schema.org',
                      '@type': 'CollectionPage',
                      'name': `${cat.name || cat.title} Collection — SHRAVIKO`,
                      'description': cat.description,
                      'url': `https://shraviko.com/category/${selectedCategoryId}`
                    }} />
                  </>
                );
              })()}
              <CategoryPage
                category={categoryDetailsMap[selectedCategoryId] || {
                  id: selectedCategoryId,
                  title: selectedCategoryId.toUpperCase(),
                  name: selectedCategoryId.toUpperCase(),
                  image: '/assets/Incense cover.jpg',
                  description: 'Sacred collection'
                }}
                categories={CATEGORIES}
                products={PRODUCTS}
                onBackToHome={handleGoHome}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
                onOpenQuickView={(product) => setQuickViewProduct(product)}
                onSelectProduct={handleSelectProduct}
              />
            </>
          ) : (
            /* ── Premium Minimal Homepage ── */
            <>
              <SEOHead
                title="SHRAVIKO — Premium Indian Pooja Essentials"
                description="Elevate daily rituals with Shraviko. Pure brassware, heavy copper vessels, organic temple flower incense, handcrafted pooja thalis, and sacred yantras. Made in India."
                canonicalPath="/"
              />
              {/* Organization + WebSite + Store JSON-LD */}
              <JsonLd data={[
                {
                  '@context': 'https://schema.org',
                  '@type': 'Organization',
                  'name': 'SHRAVIKO',
                  'url': 'https://shraviko.com',
                  'logo': 'https://shraviko.com/assets/Logo/LOGO.png',
                  'description': 'Premium Indian pooja essentials — handcrafted brassware, pure copper vessels, sacred yantras, Rudraksha malas, and organic incense. Made in India.',
                  'contactPoint': {
                    '@type': 'ContactPoint',
                    'telephone': '+917742320607',
                    'contactType': 'customer service',
                    'email': 'info@shraviko.com',
                    'areaServed': 'IN',
                    'availableLanguage': ['English', 'Hindi']
                  },
                  'sameAs': [
                    'https://www.instagram.com/shraviko/',
                    'https://www.facebook.com/profile.php?id=61593917600311',
                    'https://www.amazon.in/s?k=shraviko'
                  ]
                },
                {
                  '@context': 'https://schema.org',
                  '@type': 'WebSite',
                  'name': 'SHRAVIKO',
                  'url': 'https://shraviko.com',
                  'potentialAction': {
                    '@type': 'SearchAction',
                    'target': 'https://shraviko.com/all-collections?q={search_term_string}',
                    'query-input': 'required name=search_term_string'
                  }
                },
                {
                  '@context': 'https://schema.org',
                  '@type': 'Store',
                  'name': 'SHRAVIKO',
                  'url': 'https://shraviko.com',
                  'logo': 'https://shraviko.com/assets/Logo/LOGO.png',
                  'image': 'https://shraviko.com/assets/Logo/LOGO.png',
                  'telephone': '+917742320607',
                  'email': 'info@shraviko.com',
                  'address': {
                    '@type': 'PostalAddress',
                    'addressLocality': 'Udaipur',
                    'addressRegion': 'Rajasthan',
                    'postalCode': '313001',
                    'addressCountry': 'IN'
                  },
                  'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': '24.5854',
                    'longitude': '73.7125'
                  },
                  'areaServed': { '@type': 'Country', 'name': 'India' },
                  'priceRange': '₹₹',
                  'sameAs': [
                    'https://www.instagram.com/shraviko/',
                    'https://www.facebook.com/profile.php?id=61593917600311',
                    'https://www.amazon.in/s?k=shraviko'
                  ]
                }
              ]} />
              {/* 1. Hero — full-width image carousel with minimal text */}
              <Hero
                onExploreClick={() => {
                  setCurrentPage('all-collections');
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                onRitualsClick={() => handleSelectCategory('mandir-essentials')}
                onVideoSlideChange={(isVideoSlide) => setHeroVideoPlaying(isVideoSlide)}
              />

              {/* 3. Shop by Collection — 4 large visual cards */}
              <div className="smooth-reveal">
                <Collections onSelectCategory={handleSelectCategory} />
              </div>

              {/* 3a. Special Edition Spotlight — Shraviko Silver Chain Dhan Yog Bracelet */}
              <div className="smooth-reveal">
                <DhanYogSpotlight
                  product={PRODUCTS.find((p) => p.id === 'energy-bracelet-silver-chain')}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={handleSelectProduct}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlistIds.includes('energy-bracelet-silver-chain')}
                />
              </div>

              {/* 3b. E-Commerce Showcase — Energy Stones, Bracelets, Pyrite & Vastu Frames */}
              <div className="smooth-reveal">
                <EnergyStonesHomeSection
                  products={PRODUCTS}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistIds={wishlistIds}
                  onOpenQuickView={(product) => setQuickViewProduct(product)}
                  onSelectProduct={handleSelectProduct}
                  onExploreEnergyStones={() => handleSelectCategory('energy-stones')}
                />
              </div>

              {/* 4. Most Loved Products — Glass Shivling, Sphatik Shree Yantra, Brass Pyramid, Crystal Turtle */}
              <div className="smooth-reveal">
                <Bestsellers
                  products={['vastu-crystal-glass-shivling', 'vastu-crystal-glass-yantra', 'mandir-sphatik-mala', 'vastu-crystal-glass-turtle']
                    .map(id => PRODUCTS.find(p => p.id === id))
                    .filter(Boolean)}
                  heading="OUR SELECTION
EXPLORE SHRAVIKO"
                  limit={4}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistIds={wishlistIds}
                  onOpenQuickView={(product) => setQuickViewProduct(product)}
                  onSelectProduct={handleSelectProduct}
                />
              </div>

              {/* 5. Mandir Essentials Editorial Feature */}
              <div className="smooth-reveal">
                <MandirFeature
                  onExplore={() => handleSelectCategory('mandir-essentials')}
                  onSelectProduct={handleSelectProduct}
                  onAddToCart={handleAddToCart}
                />
              </div>



              {/* 7. Brand Story */}
              <div id="brand-story" className="smooth-reveal">
                <BrandStory onDiscover={handleGoAbout} />
              </div>

              {/* 8. Corporate Gifting Section */}
              <div className="smooth-reveal">
                <section className="py-14 sm:py-20 bg-[#1C1715] text-white relative overflow-hidden">
                  {/* Background image */}
                  <img
                    src="/Outside images/mandiressentialmobileview.webp"
                    alt="Corporate Gifting"
                    className="block sm:hidden absolute inset-0 w-full h-full object-cover opacity-25 hero-image-crisp"
                    style={{ objectPosition: 'center center' }}
                  />
                  <img
                    src="/Outside images/essentialhero.webp"
                    alt="Corporate Gifting"
                    className="hidden sm:block absolute inset-0 w-full h-full object-cover opacity-20 hero-image-crisp"
                    style={{ objectPosition: 'center center' }}
                  />
                  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                      <p className="text-[10px] font-cinzel tracking-[0.3em] text-[#C5A059] uppercase mb-4">Corporate & Bulk</p>
                      <h2 className="font-cinzel font-bold text-white leading-tight mb-5" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.75rem)' }}>
                        Thoughtful Gifts.<br />Meaningful Impact.
                      </h2>
                      <p className="text-sm text-white/70 font-light leading-relaxed mb-8 max-w-md">
                        Curated spiritual and lifestyle gifts for teams, clients, celebrations, and special occasions.
                      </p>
                      {/* Benefit badges */}
                      <div className="flex flex-wrap gap-3 mb-10">
                        {['Bulk Orders', 'Custom Packaging', 'Customisation'].map((b) => (
                          <span key={b} className="px-4 py-1.5 border border-[#C5A059]/40 text-[#D4B896] text-[10px] font-cinzel tracking-widest uppercase rounded">
                            {b}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => handleSelectCategory('kits')}
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#57324F] hover:bg-[#42253C] active:bg-[#351C30] text-white text-xs font-manrope font-semibold rounded-xl transition-all duration-200 active:scale-95 group min-h-[48px]"
                      >
                        Explore Corporate Gifting
                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                      </button>
                    </div>
                  </div>
                </section>
              </div>

              {/* 9. Brand Landscape Banner — Animated Sacred Aura & Dynamic Elements */}
              <div className="smooth-reveal">
                <section
                  className="relative w-full overflow-hidden select-none"
                  style={{
                    background: '#ffffff',
                    borderTop: '1px solid rgba(229, 195, 120, 0.35)',
                    borderBottom: '1px solid rgba(229, 195, 120, 0.35)',
                    minHeight: 'clamp(160px, 25vw, 260px)',
                  }}
                >
                  {/* 1. Moving Background Pattern (Continuous Slow Pan) */}
                  <div
                    className="absolute inset-0 opacity-[0.12] pointer-events-none animate-bg-pan-slow"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23681521' fill-opacity='1'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3Ccircle cx='40' cy='40' r='12' stroke='%23681521' stroke-width='1' fill='none'/%3E%3Ccircle cx='40' cy='40' r='22' stroke='%23681521' stroke-width='0.5' fill='none'/%3E%3Ccircle cx='40' cy='40' r='34' stroke='%23681521' stroke-width='0.3' fill='none'/%3E%3C/g%3E%3C/svg%3E")`,
                      backgroundSize: '80px 80px',
                    }}
                  />

                  {/* 2. Sweeping Light Sheen (Shimmer Beam across banner) */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="w-1/3 h-[200%] absolute -top-1/2 left-0 bg-gradient-to-r from-transparent via-amber-200/25 to-transparent blur-lg animate-golden-shimmer-sweep pointer-events-none" />
                  </div>

                  {/* 3. Floating Golden Dust Particles */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-[20%] left-[12%] w-2.5 h-2.5 bg-amber-500/50 rounded-full blur-[1px] animate-float-sparkle-1" />
                    <div className="absolute top-[65%] left-[30%] w-2 h-2 bg-amber-400/60 rounded-full blur-[1px] animate-float-sparkle-2" />
                    <div className="absolute top-[25%] left-[55%] w-3 h-3 bg-amber-500/40 rounded-full blur-[1px] animate-float-sparkle-1" style={{ animationDelay: '1.5s' }} />
                    <div className="absolute top-[70%] left-[78%] w-2 h-2 bg-amber-500/70 rounded-full blur-[1px] animate-float-sparkle-2" style={{ animationDelay: '2.5s' }} />
                    <div className="absolute top-[15%] left-[88%] w-2.5 h-2.5 bg-amber-400/55 rounded-full blur-[1px] animate-float-sparkle-1" style={{ animationDelay: '3.2s' }} />
                  </div>

                  {/* 4. Rotating Sacred Sun Mandala (Aura behind the Logo) */}
                  <div className="absolute left-[0.5%] sm:left-[1.5%] lg:left-[2.5%] top-1/2 -translate-y-1/2 pointer-events-none opacity-30 animate-spin-slow">
                    <svg className="w-[180px] h-[180px] sm:w-[260px] sm:h-[260px] lg:w-[320px] lg:h-[320px] text-[#8C1E2E]" viewBox="0 0 200 200" fill="currentColor">
                      <g transform="translate(100,100)">
                        <circle r="90" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 4" />
                        <circle r="78" fill="none" stroke="currentColor" strokeWidth="1" />
                        <circle r="65" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        {[...Array(12)].map((_, i) => (
                          <path key={i} d="M 0,-65 Q 12,-40 0,-15 Q -12,-40 0,-65" fill="none" stroke="currentColor" strokeWidth="1" transform={`rotate(${i * 30})`} />
                        ))}
                        {[...Array(24)].map((_, i) => (
                          <circle key={i} cx={78 * Math.cos((i * 15 * Math.PI) / 180)} cy={78 * Math.sin((i * 15 * Math.PI) / 180)} r="2" fill="currentColor" />
                        ))}
                      </g>
                    </svg>
                  </div>

                  {/* 5. Rotating Sacred Mandala (Aura behind OM Symbol on Right) */}
                  <div className="absolute right-[1%] sm:right-[3%] lg:right-[5%] top-1/2 -translate-y-1/2 pointer-events-none opacity-25 animate-spin-reverse-slow hidden sm:block">
                    <svg className="w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] lg:w-[290px] lg:h-[290px] text-[#8C1E2E]" viewBox="0 0 200 200" fill="currentColor">
                      <g transform="translate(100,100)">
                        <circle r="85" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                        <circle r="70" fill="none" stroke="currentColor" strokeWidth="0.8" />
                        {[...Array(16)].map((_, i) => (
                          <path key={i} d="M 0,-70 C 10,-50 10,-30 0,-10 C -10,-30 -10,-50 0,-70" fill="none" stroke="currentColor" strokeWidth="0.9" transform={`rotate(${i * 22.5})`} />
                        ))}
                      </g>
                    </svg>
                  </div>

                  {/* Inner layout — Logo left, text center */}
                  <div className="relative z-10 flex items-center justify-between h-full w-full max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6 py-4 sm:py-6 gap-2 sm:gap-4">

                    {/* LEFT — Shraviko Circular Emblem Logo */}
                    <div className="flex-shrink-0 flex items-center relative z-10">
                      <div
                        className="rounded-full overflow-hidden flex items-center justify-center"
                        style={{
                          width: 'clamp(140px, 20vw, 240px)',
                          height: 'clamp(140px, 20vw, 240px)',
                        }}
                      >
                        <img
                          src="/assets/Logo/LOGO.png"
                          alt="Shraviko Sacred Logo"
                          className="w-full h-full object-contain rounded-full"
                        />
                      </div>
                    </div>

                    {/* CENTER — Big & Bold Message with Animated Appearance & Royal Color Palette */}
                    <div className="flex-1 text-center px-1 sm:px-4 flex flex-col items-center justify-center">
                      {/* 1. Top Tagline */}
                      <div className="flex items-center justify-center gap-2 mb-1 sm:mb-1.5 w-full">
                        <span className="h-[1.5px] w-6 sm:w-10 bg-[#57324F]/30 hidden xs:inline-block" />
                        <p className="font-manrope font-semibold text-[0.68rem] sm:text-xs lg:text-sm tracking-[0.2em] uppercase sm:whitespace-nowrap text-[#57324F]">
                          ✦ Where Tradition Meets Positive Energy ✦
                        </p>
                        <span className="h-[1.5px] w-6 sm:w-10 bg-[#57324F]/30 hidden xs:inline-block" />
                      </div>

                      {/* 2. Main Headline */}
                      <h2
                        className="font-fraunces font-bold text-[#2C2623] leading-tight tracking-tight sm:whitespace-nowrap"
                        style={{
                          fontSize: 'clamp(1rem, 2.7vw, 2.25rem)',
                        }}
                      >
                        From Daily Pooja to Festive Rituals
                      </h2>

                      {/* 3. Bottom Statement */}
                      <div className="mt-1 sm:mt-1.5">
                        <p
                          className="font-fraunces font-bold text-[#57324F] tracking-wide uppercase sm:whitespace-nowrap"
                          style={{
                            fontSize: 'clamp(0.95rem, 3.2vw, 2.2rem)',
                          }}
                        >
                          We Have It All
                        </p>
                        <div className="w-16 sm:w-24 h-[2px] bg-[#57324F]/30 mx-auto mt-1 sm:mt-1.5" />
                      </div>
                    </div>

                  </div>
                </section>
              </div>



            </>
          )}
        </main>

        {/* Footer with dark luxury background container */}
        <div className="bg-[#0E0C0B]">
          <Footer
            onSelectCategory={handleSelectCategory}
            onGoSupport={handleGoSupport}
            onGoPrivacy={handleGoPrivacy}
            onGoRefundPolicy={handleGoRefundPolicy}
            onGoTerms={handleGoTerms}
            onGoAbout={handleGoAbout}
          />
        </div>

        {/* Mobile Sticky Bottom Navigation Bar */}
        <MobileBottomNav
          cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
          wishlistCount={wishlistIds.length}
          currentPage={currentPage}
          onGoHome={handleGoHome}
          onOpenCategories={() => {
            handleSelectCategory('all-collections');
          }}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        {/* Slide-out Cart Drawer */}
        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onProceedToCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
          appliedPromo={appliedPromo}
          onApplyPromo={(promo) => {
            setAppliedPromo(promo);
            showToast('Promo Applied', `${promo.code} applied! 10% launch discount added.`, 'success');
          }}
          onRemovePromo={() => {
            setAppliedPromo(null);
            showToast('Promo Removed', 'Discount code removed from cart.', 'info');
          }}
        />

        {/* Wishlist Drawer */}
        <WishlistDrawer
          isOpen={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          wishlistProducts={wishlistProducts}
          onRemoveFromWishlist={(id) => setWishlistIds((prev) => prev.filter((wId) => wId !== id))}
          onAddToCart={handleAddToCart}
        />

        {/* Search Modal */}
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          products={PRODUCTS}
          onOpenQuickView={(product) => setQuickViewProduct(product)}
          onAddToCart={handleAddToCart}
        />

        {/* Quick View Product Modal */}
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        />

        {/* Checkout Simulator Modal */}
        <CheckoutModal
          isOpen={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          cartItems={cartItems}
          onClearCart={handleClearCart}
          appliedPromo={appliedPromo}
        />

        {/* Welcome Offer Popup Modal */}
        <WelcomeOfferModal
          onApplyCoupon={(code) => {
            setAppliedPromo({ code, discountPercent: 10 });
            showToast('🎉 WELCOME10 applied! 10% OFF added to your checkout.');
          }}
        />

        {/* Toast Notification Container */}
        <Toast toast={toast} onClose={() => setToast(null)} />

      </div>
    </LenisProvider>
  );
}

export default App;
