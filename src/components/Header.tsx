import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Moon, ShoppingBag, Sun, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/catalog';

export type RoutePath =
  | { page: 'home' }
  | { page: 'shop'; room?: string }
  | { page: 'product'; id: string }
  | { page: 'custom' }
  | { page: 'about' }
  | { page: 'journal' }
  | { page: 'article'; id: string }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'contact' };

interface HeaderProps {
  route: RoutePath;
  navigate: (next: RoutePath) => void;
  bagCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const NAV_ITEMS: { label: string; route: RoutePath; key: string }[] = [
  { label: 'Shop furniture', route: { page: 'shop' }, key: 'shop' },
  { label: 'Custom furniture', route: { page: 'custom' }, key: 'custom' },
  { label: 'Our story', route: { page: 'about' }, key: 'about' },
  { label: 'Journal', route: { page: 'journal' }, key: 'journal' },
  { label: 'Contact', route: { page: 'contact' }, key: 'contact' },
];

export function Header({
  route,
  navigate,
  bagCount,
  isDark,
  onToggleTheme,
  mobileMenuOpen,
  setMobileMenuOpen,
}: HeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const handleLinkClick = (target: RoutePath) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  const isNavActive = (key: string) => {
    if (key === 'shop') return route.page === 'shop' || route.page === 'product';
    if (key === 'journal') return route.page === 'journal' || route.page === 'article';
    return route.page === key;
  };

  return (
    <>
      <div className="bg-(--primary) text-(--primary-foreground) h-8 px-[5%] flex items-center justify-center relative text-[10px] tracking-[0.06em]">
        <span className="truncate">Thoughtfully crafted in Katampe, Abuja · Nationwide delivery across Nigeria</span>
      </div>

      <header className="sticky top-0 z-30 border-b border-(--border) bg-(--background)/95 backdrop-blur-sm h-16 md:h-20 px-[5%] flex items-center justify-between gap-8 transition-colors">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick({ page: 'home' })}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary) cursor-pointer"
          aria-label="Furniture City Home"
        >
          <div className="w-28 md:w-36 h-11 md:h-13 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={BRAND.logoSrc}
              alt="Furniture City — Comfort for every residence"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.42] mix-blend-multiply dark:invert dark:mix-blend-screen transition-[filter] duration-200"
            />
          </div>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-[12px] tracking-[0.02em]">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.key);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'text-(--foreground) font-medium'
                    : 'text-(--muted-foreground) hover:text-(--foreground)'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0.5 left-0 right-0 h-px bg-(--primary) transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Utility Controls */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-transparent hover:border-(--border) hover:bg-(--secondary)/70 text-(--foreground) transition-colors cursor-pointer"
          >
            {isDark ? <Sun size={18} strokeWidth={1.6} /> : <Moon size={18} strokeWidth={1.6} />}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'cart' })}
            aria-label={`Shopping bag with ${bagCount} items`}
            className="h-10 px-3 inline-flex items-center gap-2 rounded-sm hover:bg-(--secondary)/70 text-(--foreground) text-[12px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <ShoppingBag size={18} strokeWidth={1.6} />
            <span className="hidden sm:inline">Bag</span>
            <span className="w-5 h-5 rounded-full bg-(--secondary) text-(--foreground) text-[10px] font-medium inline-flex items-center justify-center tabular-nums">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-sm text-(--foreground) hover:bg-(--secondary)/70 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay sliding smoothly from above */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-fullscreen-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0.7 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0.7 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-(--background) text-(--foreground) flex flex-col justify-between px-[6%] py-5 overflow-y-auto will-change-transform lg:hidden"
          >
            {/* Top bar inside overlay */}
            <div className="flex items-center justify-between border-b border-(--border) pb-4">
              <button
                type="button"
                onClick={() => handleLinkClick({ page: 'home' })}
                className="w-32 h-11 overflow-hidden flex items-center justify-center cursor-pointer"
                aria-label="Furniture City Home"
              >
                <img
                  src={BRAND.logoSrc}
                  alt="Furniture City"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-[1.42] mix-blend-multiply dark:invert dark:mix-blend-screen"
                />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-(--border) text-(--foreground) cursor-pointer"
                >
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-sm bg-(--secondary) text-(--foreground) cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Primary Navigation Links */}
            <nav aria-label="Mobile links" className="my-auto py-8 flex flex-col gap-1">
              {[
                { label: 'Home', route: { page: 'home' } as RoutePath, key: 'home' },
                ...NAV_ITEMS,
                { label: `Your bag (${bagCount})`, route: { page: 'cart' } as RoutePath, key: 'cart' },
              ].map((item, idx) => {
                const active = item.key === 'home' ? route.page === 'home' : item.key === 'cart' ? route.page === 'cart' : isNavActive(item.key);
                return (
                  <motion.button
                    key={item.key}
                    type="button"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.035,
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => handleLinkClick(item.route)}
                    className={`w-full py-3.5 border-b border-(--border)/60 flex items-center justify-between text-left font-display text-3xl cursor-pointer transition-colors ${
                      active ? 'text-(--primary) italic' : 'text-(--foreground) hover:text-(--primary)'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={18} className="opacity-50" />
                  </motion.button>
                );
              })}
            </nav>

            {/* Studio Footer inside overlay */}
            <div className="pt-4 border-t border-(--border) flex flex-col gap-4">
              <div className="text-xs text-(--muted-foreground) leading-relaxed">
                <p className="text-(--foreground) font-medium mb-1">Abuja Showroom</p>
                <p>
                  {BRAND.addressLine1} {BRAND.addressLine2}
                </p>
                <p className="mt-1 tabular-nums">{BRAND.phoneDisplay} · {BRAND.hours}</p>
              </div>

              <a
                href={getWhatsAppUrl('Hello Furniture City, I would like to inquire about your furniture collection.')}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-5 bg-(--success) text-white text-xs font-medium tracking-wide inline-flex items-center justify-center gap-2 rounded-sm"
              >
                <MessageCircle size={17} />
                <span>Chat with us on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
