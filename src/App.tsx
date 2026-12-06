import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { FinishOption, PRODUCTS } from './data/catalog';
import { Footer } from './components/Footer';
import { Header, RoutePath } from './components/Header';
import { AboutView } from './pages/AboutView';
import { CartItem, CartView } from './pages/CartView';
import { CheckoutView } from './pages/CheckoutView';
import { ContactView } from './pages/ContactView';
import { CustomOrderView } from './pages/CustomOrderView';
import { HomeView } from './pages/HomeView';
import { JournalArticleView, JournalView } from './pages/JournalView';
import { ProductDetailView } from './pages/ProductDetailView';
import { ShopView } from './pages/ShopView';

const CART_STORAGE_KEY = 'furniture-city-bag-v1';
const THEME_STORAGE_KEY = 'furniture-city-theme';

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [route, setRoute] = useState<RoutePath>({ page: 'home' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  const navigate = (next: RoutePath) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleAddToBag = (id: string, finish: FinishOption) => {
    const product = PRODUCTS.find((p) => p.id === id);
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === id && item.colour === finish);
      if (existing) {
        return prev.map((item) =>
          item.id === id && item.colour === finish
            ? { ...item, quantity: Math.min(20, item.quantity + 1) }
            : item
        );
      }
      return [...prev, { id, colour: finish, quantity: 1 }];
    });

    if (product) {
      setToastMessage(`${product.name} (${finish}) added to your bag`);
      setTimeout(() => {
        setToastMessage((curr) =>
          curr === `${product.name} (${finish}) added to your bag` ? null : curr
        );
      }, 2600);
    }
  };

  const handleUpdateQty = (id: string, colour: FinishOption, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id, colour);
      return;
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.id === id && item.colour === colour
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  };

  const handleRemoveItem = (id: string, colour: FinishOption) => {
    setBagItems((prev) => prev.filter((item) => !(item.id === id && item.colour === colour)));
  };

  const handleClearCart = () => {
    setBagItems([]);
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const pageKey =
    route.page === 'product'
      ? `product-${route.id}`
      : route.page === 'article'
      ? `article-${route.id}`
      : route.page === 'shop'
      ? `shop-${route.room ?? 'all'}`
      : route.page;

  return (
    <div className="min-h-screen flex flex-col bg-(--background) text-(--foreground)">
      <Header
        route={route}
        navigate={navigate}
        bagCount={bagCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {route.page === 'home' && (
              <HomeView navigate={navigate} onAddToBag={handleAddToBag} />
            )}

            {route.page === 'shop' && (
              <ShopView
                initialRoom={route.room}
                onSelectProduct={(id) => navigate({ page: 'product', id })}
              />
            )}

            {route.page === 'product' && (
              <ProductDetailView
                productId={route.id}
                navigate={navigate}
                onAddToBag={handleAddToBag}
              />
            )}

            {route.page === 'custom' && <CustomOrderView navigate={navigate} />}

            {route.page === 'about' && <AboutView navigate={navigate} />}

            {route.page === 'journal' && <JournalView navigate={navigate} />}

            {route.page === 'article' && (
              <JournalArticleView articleId={route.id} navigate={navigate} />
            )}

            {route.page === 'cart' && (
              <CartView
                items={bagItems}
                onUpdateQty={handleUpdateQty}
                onRemove={handleRemoveItem}
                navigate={navigate}
              />
            )}

            {route.page === 'checkout' && (
              <CheckoutView
                items={bagItems}
                onClearCart={handleClearCart}
                navigate={navigate}
              />
            )}

            {route.page === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer navigate={navigate} />

      {/* Subtle Bag Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 right-5 z-40 bg-(--card) text-(--foreground) border border-(--border) shadow-lg px-4 py-3 text-xs flex items-center gap-3"
          >
            <Check size={14} className="text-(--success) shrink-0" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => navigate({ page: 'cart' })}
              className="underline underline-offset-4 font-medium hover:text-(--primary) cursor-pointer whitespace-nowrap"
            >
              View bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
