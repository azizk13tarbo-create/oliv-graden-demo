import { useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  RestaurantDataProvider,
  useRestaurantData,
} from './context/RestaurantDataContext';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SpecialsShowcaseSection } from './components/SpecialsShowcaseSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { OpeningHoursSection } from './components/OpeningHoursSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingWidget } from './components/WhatsAppFloatingWidget';
import { CartDrawer } from './components/CartDrawer';
import { AdminDashboard } from './components/admin/AdminDashboard';
import {
  addDishToCart,
  getCartSummary,
  removeDishFromCart,
  updateCartQuantity,
  type CartItem,
  type OrderDishInput,
} from './utils/cart';

function RestaurantPlatformShell() {
  const { settings } = useRestaurantData();
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(
    () => window.location.hash === '#admin'
  );

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const cartSummary = useMemo(() => getCartSummary(cartItems), [cartItems]);
  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const handleAddToCart = (dish: OrderDishInput) => {
    setCartItems((prev) => addDishToCart(prev, dish));
  };

  const handleOrderNow = (dish: OrderDishInput) => {
    setCartItems((prev) => addDishToCart(prev, dish));
    setCartOpen(true);
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setCartItems((prev) => updateCartQuantity(prev, dishId, delta));
  };

  const handleRemoveItem = (dishId: string) => {
    setCartItems((prev) => removeDishFromCart(prev, dishId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenAdmin = () => {
    setAdminOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCloseAdmin = () => {
    setAdminOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  if (adminOpen) {
    return <AdminDashboard onClose={handleCloseAdmin} />;
  }

  const showAnnouncement =
    !bannerDismissed &&
    settings.announcementActive &&
    settings.announcementText.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5ED] text-[#242424]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded bg-[#123D32] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <AnnouncementBanner
        dismissed={bannerDismissed}
        onDismiss={() => setBannerDismissed(true)}
      />

      <Navbar
        hasAnnouncementBanner={showAnnouncement}
        cartCount={cartSummary.totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <Hero />
        <AboutSection />
        <SpecialsShowcaseSection
          onAddToCart={handleAddToCart}
          onOrderNow={handleOrderNow}
          cartQuantities={cartQuantities}
        />
        <MenuSection
          onAddToCart={handleAddToCart}
          onOrderNow={handleOrderNow}
          cartQuantities={cartQuantities}
          cartTotalCount={cartSummary.totalItems}
          onOpenCart={() => setCartOpen(true)}
        />
        <GallerySection />
        <WhyChooseUs />
        <OpeningHoursSection />
        <ReviewsSection />
        <ReservationSection />
        <ContactSection />
      </main>

      <Footer onOpenAdmin={handleOpenAdmin} />
      <WhatsAppFloatingWidget />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <RestaurantDataProvider>
        <RestaurantPlatformShell />
      </RestaurantDataProvider>
    </ErrorBoundary>
  );
}
