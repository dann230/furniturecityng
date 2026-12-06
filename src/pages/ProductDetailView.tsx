import { useState } from 'react';
import { Expand, Hammer, MessageCircle, ShoppingBag, Truck, X } from 'lucide-react';
import { FinishOption, formatNaira, getWhatsAppUrl, PRODUCTS } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { MediaImage, ProductVisual } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailViewProps {
  productId: string;
  navigate: (next: RoutePath) => void;
  onAddToBag: (id: string, finish: FinishOption) => void;
}

const FINISHES: { key: FinishOption; swatchClass: string }[] = [
  { key: 'Natural', swatchClass: 'bg-[#DFD2BC]' },
  { key: 'Walnut', swatchClass: 'bg-[#5D4332]' },
  { key: 'Olive', swatchClass: 'bg-[#6F7558]' },
];

export function ProductDetailView({
  productId,
  navigate,
  onAddToBag,
}: ProductDetailViewProps) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>('Natural');
  const [activeSlide, setActiveSlide] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  if (!product) {
    return (
      <div className="py-20 px-[5%] text-center">
        <h2 className="font-display text-3xl font-medium">This piece wasn’t found.</h2>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="mt-5 px-5 py-2.5 bg-(--primary) text-(--primary-foreground) text-xs font-medium cursor-pointer"
        >
          Back to collection
        </button>
      </div>
    );
  }

  const slides = product.gallery ?? [];
  const currentSlide = slides[activeSlide];
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    onAddToBag(product.id, selectedFinish);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div>
      <div className="px-[5%] pt-8 pb-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2.5 text-[11px] text-(--muted-foreground) mb-8">
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="hover:text-(--foreground) cursor-pointer"
          >
            The collection
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', room: product.category })}
            className="hover:text-(--foreground) cursor-pointer"
          >
            {product.category}
          </button>
          <span>/</span>
          <span className="text-(--foreground)">{product.name}</span>
        </div>

        {/* Detail Split: Compact Left Gallery + Sticky Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,480px)_1fr] gap-10 lg:gap-14 items-start">
          {/* Left Compact Gallery */}
          <div className="w-full max-w-[480px] mx-auto lg:mx-0">
            <div className="relative aspect-[4/3] bg-(--secondary) border border-(--border) overflow-hidden">
              {currentSlide ? (
                <MediaImage
                  src={currentSlide.image}
                  alt={`${product.name} — ${currentSlide.label}`}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: currentSlide.objectPosition ?? 'center',
                    filter:
                      selectedFinish === 'Walnut'
                        ? 'brightness(0.92) contrast(1.06) sepia(0.14)'
                        : selectedFinish === 'Olive'
                        ? 'brightness(0.97) hue-rotate(10deg) saturate(0.88)'
                        : undefined,
                  }}
                />
              ) : (
                <ProductVisual product={product} finishTint={selectedFinish} />
              )}

              {product.image && (
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Zoom image"
                  className="absolute bottom-3 right-3 h-9 px-3 bg-(--background)/90 border border-(--border) text-[11px] inline-flex items-center gap-1.5 hover:bg-(--background) cursor-pointer"
                >
                  <Expand size={13} />
                  <span>Zoom</span>
                </button>
              )}
            </div>

            {slides.length > 0 && (
              <div className="mt-3 flex items-center gap-2.5">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`relative w-16 h-12 overflow-hidden border cursor-pointer transition-all ${
                      activeSlide === idx
                        ? 'border-(--primary) ring-1 ring-(--primary)'
                        : 'border-(--border) opacity-70 hover:opacity-100'
                    }`}
                  >
                    <MediaImage src={slide.image} alt={slide.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <p className="text-[10px] text-(--muted-foreground) mt-3">
              Illustrative studio photography. Confirm final timber tone and dimensions with our Abuja team.
            </p>
          </div>

          {/* Right Purchase & Spec Module */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
              {product.category} · Furniture City
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium mt-2.5 text-balance">
              {product.name}
            </h1>

            <div className="text-xl font-medium mt-3 mb-4 tabular-nums">
              {product.id === 'zuri' ? `From ${formatNaira(product.price)}` : formatNaira(product.price)}
            </div>

            <p className="text-[13px] text-(--muted-foreground) leading-relaxed max-w-lg">
              {product.description}
            </p>

            {/* Finish Swatches */}
            <div className="mt-6">
              <p className="text-xs font-medium mb-2.5">
                Finish · <span className="text-(--muted-foreground) font-normal">{selectedFinish}</span>
              </p>
              <div className="flex items-center gap-3">
                {FINISHES.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setSelectedFinish(f.key)}
                    aria-label={`${f.key} finish`}
                    title={`${f.key} finish`}
                    className={`w-7 h-7 rounded-full ${f.swatchClass} border-2 border-(--background) cursor-pointer transition-transform ${
                      selectedFinish === f.key
                        ? 'ring-2 ring-(--primary) scale-105'
                        : 'ring-1 ring-(--border) hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7 max-w-lg">
              <button
                type="button"
                onClick={handleAdd}
                className="py-3.5 px-5 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <ShoppingBag size={15} />
                <span>{addedFeedback ? 'Added to bag' : 'Add to bag'}</span>
              </button>

              <a
                href={getWhatsAppUrl(
                  `Hello Furniture City, I'm interested in the ${product.name}. Finish: ${selectedFinish}. Listed price: ${formatNaira(product.price)}. Could you confirm availability and delivery?`
                )}
                target="_blank"
                rel="noreferrer"
                className="py-3.5 px-5 border border-(--border) bg-(--card) text-(--foreground) text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-(--secondary) transition-colors"
              >
                <MessageCircle size={15} className="text-(--success)" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[11px] text-(--muted-foreground) mt-5">
              <span className="inline-flex items-center gap-1.5">
                <Hammer size={14} className="text-(--primary)" /> Crafted in Abuja
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck size={14} className="text-(--primary)" /> Nationwide delivery
              </span>
            </div>

            {/* Accordion Specs */}
            <div className="border-t border-(--border) mt-7 max-w-lg">
              <details open className="border-b border-(--border) py-4 text-xs">
                <summary className="cursor-pointer font-medium">Materials & craftsmanship</summary>
                <p className="text-(--muted-foreground) mt-2.5 leading-relaxed">
                  {product.material}. Hand-finished by our craftspeople in Katampe, Abuja. Natural timber grain varies subtly from piece to piece.
                </p>
              </details>
              <details className="border-b border-(--border) py-4 text-xs">
                <summary className="cursor-pointer font-medium">Dimensions & sizing</summary>
                <p className="text-(--muted-foreground) mt-2.5 leading-relaxed tabular-nums">
                  {product.dimensions}. Custom dimensions are available on request through our bespoke studio.
                </p>
              </details>
              <details className="border-b border-(--border) py-4 text-xs">
                <summary className="cursor-pointer font-medium">Care & keeping</summary>
                <p className="text-(--muted-foreground) mt-2.5 leading-relaxed">
                  Dust with a soft, dry cloth. Keep away from prolonged standing water and direct heat. Clean upholstery gently with a fabric-safe cleaner.
                </p>
              </details>
              <details className="border-b border-(--border) py-4 text-xs">
                <summary className="cursor-pointer font-medium">Delivery & availability</summary>
                <p className="text-(--muted-foreground) mt-2.5 leading-relaxed">
                  Same-week delivery across Abuja and scheduled white-glove delivery nationwide. Lead times are confirmed with you prior to dispatch.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="px-[5%] py-14 border-t border-(--border)">
        <div className="mb-7">
          <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
            Better together
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1.5">
            A little company.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7 md:gap-6">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onSelect={(id) => navigate({ page: 'product', id })}
            />
          ))}
        </div>
      </section>

      {/* Zoom Modal */}
      {zoomOpen && currentSlide && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-(--card) border border-(--border) p-3"
          >
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-medium">{product.name} · {selectedFinish}</span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close zoom modal"
                className="w-8 h-8 grid place-items-center border border-(--border) cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
            <div className="aspect-[4/3] bg-(--secondary) overflow-hidden">
              <MediaImage src={currentSlide.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
