import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Expand, ShoppingBag, X } from 'lucide-react';
import { FinishOption, formatNaira, IMAGES, Product, PRODUCTS } from '../data/catalog';
import { MediaImage } from './MediaFrame';

interface ShowcaseGalleryProps {
  onViewProduct: (id: string) => void;
  onAddToBag: (id: string, finish: FinishOption) => void;
}

const SHOWCASE_PRODUCTS: Product[] = PRODUCTS.filter((p) => Boolean(p.image && p.gallery?.length));

const FINISH_OPTIONS: { key: FinishOption; label: string; swatchClass: string }[] = [
  { key: 'Natural', label: 'Natural Oak', swatchClass: 'bg-[#DFD2BC]' },
  { key: 'Walnut', label: 'Smoked Walnut', swatchClass: 'bg-[#5D4332]' },
  { key: 'Olive', label: 'Olive Linen', swatchClass: 'bg-[#6F7558]' },
];

export function ShowcaseGallery({ onViewProduct, onAddToBag }: ShowcaseGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>('Natural');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const product = SHOWCASE_PRODUCTS[activeProductIndex] ?? SHOWCASE_PRODUCTS[0];
  const slides = product.gallery ?? [
    {
      label: 'Studio' as const,
      image: product.image ?? IMAGES.heroShowroom,
      caption: product.description,
    },
  ];
  const currentSlide = slides[activeSlideIndex] ?? slides[0];

  const filterStyle: Record<FinishOption, string> = {
    Natural: 'brightness(1.02) saturate(0.96)',
    Walnut: 'brightness(0.92) contrast(1.06) sepia(0.14)',
    Olive: 'brightness(0.97) hue-rotate(10deg) saturate(0.88)',
  };

  const handleSelectProduct = (idx: number) => {
    setActiveProductIndex(idx);
    setActiveSlideIndex(0);
  };

  const handleStepProduct = (dir: -1 | 1) => {
    const next = (activeProductIndex + dir + SHOWCASE_PRODUCTS.length) % SHOWCASE_PRODUCTS.length;
    handleSelectProduct(next);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveSlideIndex((prev) => (prev + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, slides.length]);

  return (
    <section
      id="showcase-gallery"
      className="py-14 md:py-18 px-[5%] border-b border-(--border) bg-(--card)/50"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
              Interactive Showcase
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium mt-1.5 text-balance">
              Inspect every proportion.
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => handleStepProduct(-1)}
              aria-label="Previous showcase piece"
              className="w-10 h-10 inline-flex items-center justify-center border border-(--border) bg-(--background) hover:bg-(--secondary) text-(--foreground) transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs text-(--muted-foreground) tabular-nums px-2">
              0{activeProductIndex + 1} / 0{SHOWCASE_PRODUCTS.length}
            </span>
            <button
              type="button"
              onClick={() => handleStepProduct(1)}
              aria-label="Next showcase piece"
              className="w-10 h-10 inline-flex items-center justify-center border border-(--border) bg-(--background) hover:bg-(--secondary) text-(--foreground) transition-colors cursor-pointer"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Compact, deliberately proportioned showcase frame (not too wide or oversized) */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,430px)_1fr] gap-7 lg:gap-10 items-start">
          {/* Left: Compact Interactive Gallery Stage */}
          <div className="w-full max-w-[430px] mx-auto md:mx-0">
            <div className="relative aspect-[4/3] bg-(--secondary) overflow-hidden border border-(--border)">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${product.id}-${activeSlideIndex}-${selectedFinish}`}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <MediaImage
                    src={currentSlide.image}
                    alt={`${product.name} — ${currentSlide.label}`}
                    className="w-full h-full object-cover"
                    style={{
                      filter: filterStyle[selectedFinish],
                      objectPosition: currentSlide.objectPosition ?? 'center',
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand image view"
                className="absolute bottom-3 right-3 h-9 px-3 bg-(--background)/90 backdrop-blur-xs text-(--foreground) border border-(--border) text-[11px] inline-flex items-center gap-1.5 hover:bg-(--background) transition-colors cursor-pointer"
              >
                <Expand size={13} />
                <span>Inspect</span>
              </button>
            </div>

            {/* Angle / View Switcher + Compact Thumbnails */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => {
                  const isCurrent = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.label}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`View ${slide.label}`}
                      className={`relative w-14 h-11 overflow-hidden border transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-(--primary) ring-1 ring-(--primary)'
                          : 'border-(--border) opacity-70 hover:opacity-100'
                      }`}
                    >
                      <MediaImage
                        src={slide.image}
                        alt={slide.label}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 bg-(--secondary) p-1">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`px-2.5 py-1 text-[10px] whitespace-nowrap transition-colors cursor-pointer ${
                      idx === activeSlideIndex
                        ? 'bg-(--background) text-(--foreground) font-medium'
                        : 'text-(--muted-foreground) hover:text-(--foreground)'
                    }`}
                  >
                    {slide.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-2.5 text-[11px] text-(--muted-foreground) leading-relaxed">
              {currentSlide.caption}
            </p>
          </div>

          {/* Right: Piece Selector, Finish Preview & Direct Actions */}
          <div className="flex flex-col justify-between space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-(--muted-foreground)">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.dimensions}</span>
              </div>

              <h3 className="font-display text-3xl md:text-4xl font-medium mt-1.5 text-(--foreground)">
                {product.name}
              </h3>

              <p className="text-base font-medium text-(--foreground) mt-2 tabular-nums">
                {product.id === 'zuri' ? `From ${formatNaira(product.price)}` : formatNaira(product.price)}
              </p>

              <p className="text-[13px] text-(--muted-foreground) leading-relaxed mt-3 max-w-md">
                {product.description}
              </p>
            </div>

            {/* Finish Preview Swatches */}
            <div>
              <p className="text-[11px] text-(--foreground) mb-2.5">
                Finish preview · <span className="text-(--muted-foreground)">{selectedFinish}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {FINISH_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedFinish(opt.key)}
                    aria-label={opt.label}
                    title={opt.label}
                    className={`w-7 h-7 rounded-full ${opt.swatchClass} border-2 border-(--background) cursor-pointer transition-transform ${
                      selectedFinish === opt.key
                        ? 'ring-2 ring-(--primary) scale-105'
                        : 'ring-1 ring-(--border) hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Product Switcher Strip */}
            <div className="pt-2 border-t border-(--border)">
              <p className="text-[10px] uppercase tracking-[0.14em] text-(--muted-foreground) mb-2.5">
                Browse featured pieces
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SHOWCASE_PRODUCTS.map((item, idx) => {
                  const selected = idx === activeProductIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectProduct(idx)}
                      className={`px-2.5 py-2 text-left border text-[11px] transition-colors cursor-pointer truncate ${
                        selected
                          ? 'border-(--primary) bg-(--secondary) text-(--foreground) font-medium'
                          : 'border-(--border) bg-(--background) text-(--muted-foreground) hover:text-(--foreground)'
                      }`}
                    >
                      {item.name.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onAddToBag(product.id, selectedFinish)}
                className="px-5 py-2.5 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag size={14} />
                <span>Add to bag</span>
              </button>

              <button
                type="button"
                onClick={() => onViewProduct(product.id)}
                className="px-5 py-2.5 border border-(--border) bg-(--background) text-(--foreground) text-xs font-medium inline-flex items-center gap-2 hover:bg-(--secondary) transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View full details</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} enlarged preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-(--card) border border-(--border) p-3 md:p-4"
            >
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="text-xs font-medium text-(--foreground)">{product.name}</p>
                  <p className="text-[11px] text-(--muted-foreground)">
                    {currentSlide.label} · {selectedFinish} finish
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close expanded view"
                  className="w-9 h-9 inline-flex items-center justify-center border border-(--border) hover:bg-(--secondary) text-(--foreground) cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative aspect-[4/3] bg-(--secondary) overflow-hidden">
                <MediaImage
                  src={currentSlide.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  style={{
                    filter: filterStyle[selectedFinish],
                    objectPosition: currentSlide.objectPosition ?? 'center',
                  }}
                />
              </div>

              <div className="pt-3 flex items-center justify-between gap-4">
                <p className="text-[11px] text-(--muted-foreground)">{currentSlide.caption}</p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                    aria-label="Previous angle"
                    className="w-9 h-9 inline-flex items-center justify-center border border-(--border) hover:bg-(--secondary) cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex((prev) => (prev + 1) % slides.length)}
                    aria-label="Next angle"
                    className="w-9 h-9 inline-flex items-center justify-center border border-(--border) hover:bg-(--secondary) cursor-pointer"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
