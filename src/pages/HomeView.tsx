import { ArrowRight, Hammer, Leaf, MessageCircle, Truck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FinishOption, IMAGES, PRODUCTS } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { MediaImage, ProductVisual } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { ShowcaseGallery } from '../components/ShowcaseGallery';

interface HomeViewProps {
  navigate: (next: RoutePath) => void;
  onAddToBag: (id: string, finish: FinishOption) => void;
}

export function HomeView({ navigate, onAddToBag }: HomeViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const featuredProducts = PRODUCTS.slice(0, 4);

  const rooms = [
    { name: 'Living room', sub: 'Slow down. Settle in.', product: PRODUCTS[1] },
    { name: 'Dining', sub: 'Come together.', product: PRODUCTS[2] },
    { name: 'Bedroom', sub: 'Rest, beautifully.', product: PRODUCTS[3] },
    { name: 'Workspace', sub: 'Space to do your best.', product: PRODUCTS[7] },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[min(640px,calc(100svh-112px))] min-h-[470px] overflow-hidden text-(--hero-ink)">
        <MediaImage
          src={IMAGES.heroShowroom}
          alt="Sunlit Furniture City showroom with sculptural walnut furniture and ivory bouclé sofa"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[center_57%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1511]/82 via-[#1A1511]/45 to-transparent"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-2xl px-[5%] pt-16 sm:pt-20 md:pt-24"
        >
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-medium">
            <span className="w-7 h-px bg-current" aria-hidden="true" />
            <span>Comfort for every residence</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-[74px] font-medium leading-[1.03] mt-5 mb-5 text-balance">
            Furniture made
            <br />
            to <em className="italic font-normal">live with.</em>
          </h1>

          <p className="text-[13px] sm:text-sm leading-relaxed max-w-[360px] text-white/90">
            Considered design. Honest materials. Crafted in Abuja, for the spaces you call home.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mt-7">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="px-6 py-3 bg-[#FAF8F3] text-[#201D1A] text-xs font-medium inline-flex items-center gap-2.5 hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Explore the collection</span>
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'custom' })}
              className="px-6 py-3 border border-white/60 text-white text-xs font-medium inline-flex items-center gap-2.5 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Made for you</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-6 left-[5%] right-[5%] z-10 flex items-center justify-between text-[10px] tracking-[0.12em] uppercase text-white/80">
          <span>Furniture City · Katampe, Abuja</span>
          <div className="hidden sm:flex items-center gap-4">
            <span>A softer way to come home.</span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-6 h-0.5 bg-white" />
              <span className="w-6 h-0.5 bg-white/35" />
              <span className="w-6 h-0.5 bg-white/35" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-(--border) px-[5%] py-5 bg-(--background)">
          {[
            { icon: Hammer, label: 'Crafted in Nigeria' },
            { icon: Leaf, label: 'Materials that matter' },
            { icon: Truck, label: 'Nationwide delivery' },
            { icon: MessageCircle, label: 'A real person, always' },
          ].map(({ icon: Icon, label }, idx) => (
            <div
              key={label}
              className={`flex items-center justify-start lg:justify-center gap-3 py-2.5 lg:py-1 text-[11px] sm:text-xs text-(--foreground) ${
                idx < 3 ? 'lg:border-r lg:border-(--border)' : ''
              } ${idx % 2 === 0 ? 'pr-3 border-r border-(--border) lg:pr-0' : 'pl-4 lg:pl-0'}`}
            >
              <Icon size={19} strokeWidth={1.35} className="text-(--primary) shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Room Categories */}
      <Reveal>
        <section className="py-14 md:py-16 px-[5%]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
                A place for every piece
              </p>
              <h2 className="font-display text-4xl md:text-[44px] font-medium mt-1.5 text-balance">
                Find your room.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="w-fit inline-flex items-center gap-3 pb-1 border-b border-(--foreground) text-xs hover:text-(--primary) hover:border-(--primary) transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Explore all furniture</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5">
            {rooms.map((room) => (
              <button
                key={room.name}
                type="button"
                onClick={() => navigate({ page: 'shop', room: room.name })}
                className="group relative aspect-[4/4.2] bg-(--secondary) overflow-hidden text-left cursor-pointer"
              >
                <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                  <ProductVisual product={room.product} />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-none">{room.name}</h3>
                    <p className="text-[10px] text-white/80 mt-1">{room.sub}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-white/70 grid place-items-center shrink-0 group-hover:bg-white group-hover:text-[#201D1A] transition-colors">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Interactive Product Showcase Gallery (Compact & Contained) */}
      <Reveal>
        <ShowcaseGallery
          onViewProduct={(id) => navigate({ page: 'product', id })}
          onAddToBag={onAddToBag}
        />
      </Reveal>

      {/* Featured Collection */}
      <Reveal>
        <section className="py-14 md:py-16 px-[5%]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
                The everyday collection
              </p>
              <h2 className="font-display text-4xl md:text-[44px] font-medium mt-1.5 text-balance">
                Pieces to come home to.
              </h2>
              <p className="text-xs text-(--muted-foreground) mt-2">
                Quietly distinctive. Endlessly liveable.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="w-fit inline-flex items-center gap-3 pb-1 border-b border-(--foreground) text-xs hover:text-(--primary) hover:border-(--primary) transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Shop the collection</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(id) => navigate({ page: 'product', id })}
              />
            ))}
          </div>
        </section>
      </Reveal>

      {/* Craftsmanship Band */}
      <Reveal>
        <section className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="min-h-[340px] lg:min-h-[520px] bg-(--secondary) overflow-hidden">
            <MediaImage
              src={IMAGES.craftWorkshop}
              alt="Nigerian master artisan hand-finishing solid wood furniture in our workshop"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-(--secondary) px-[7%] py-12 lg:py-16 lg:px-[12%] flex flex-col justify-center items-start">
            <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
              From our hands to your home
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium mt-4 mb-5 leading-[1.06] text-balance">
              Good furniture.
              <br />
              Honest roots.
            </h2>
            <p className="text-[13px] text-(--muted-foreground) leading-relaxed max-w-sm mb-6">
              Every curve, every joint, every finish has a story. Ours is rooted in Abuja, where considered design meets the hands of master Nigerian craftspeople.
            </p>

            <div className="w-full pt-5 mb-7 border-t border-(--border) flex items-center gap-4 text-[11px] text-(--foreground)">
              <Hammer size={22} strokeWidth={1.35} className="text-(--primary) shrink-0" />
              <span>
                Local hands. Lasting materials.
                <br />
                Made with intention, not in a hurry.
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'about' })}
              className="inline-flex items-center gap-3 pb-1 border-b border-(--foreground) text-xs hover:text-(--primary) hover:border-(--primary) transition-colors cursor-pointer"
            >
              <span>Meet Furniture City</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </Reveal>

      {/* Custom Commission Banner */}
      <Reveal>
        <section className="bg-(--primary) text-(--primary-foreground) px-[5%] py-12 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[44px] font-medium leading-tight text-balance">
              Your space. Your kind of furniture.
            </h2>
            <p className="text-xs sm:text-[13px] opacity-85 mt-2">
              Something specific in mind? Let’s craft a piece that’s uniquely yours.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'custom' })}
            className="w-fit px-6 py-3 bg-(--background) text-(--foreground) text-xs font-medium inline-flex items-center gap-2.5 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start a custom piece</span>
            <ArrowRight size={15} />
          </button>
        </section>
      </Reveal>
    </div>
  );
}
