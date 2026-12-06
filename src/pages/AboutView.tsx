import { ArrowRight } from 'lucide-react';
import { BRAND, IMAGES } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { MediaImage } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';

interface AboutViewProps {
  navigate: (next: RoutePath) => void;
}

export function AboutView({ navigate }: AboutViewProps) {
  return (
    <div>
      <Reveal>
        <div className="px-[5%] pt-12 pb-8">
          <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
            Rooted here. Made to last.
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium mt-3 mb-3 text-balance">
            Good furniture. Honest roots.
          </h1>
          <p className="text-xs sm:text-[13px] text-(--muted-foreground) max-w-md leading-relaxed">
            A contemporary Nigerian furniture studio crafting comfort for every residence from Katampe, Abuja.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="px-[5%] pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="aspect-[4/4.2] bg-(--secondary) overflow-hidden">
            <MediaImage
              src={IMAGES.craftWorkshop}
              alt="Master craftsperson shaping solid timber in the Furniture City workshop"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground) mb-4">
              The Furniture City Way
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] mb-5 text-balance">
              Furniture is personal.
              <br />
              So is how we make it.
            </h2>

            <div className="space-y-4 text-[13px] text-(--muted-foreground) leading-relaxed">
              <p>
                We believe the pieces in your home should do more than fill a room. They should make everyday moments feel quieter and warmer: a favourite seat, a shared table, a peaceful place to rest.
              </p>
              <p>
                From our showroom at {BRAND.addressLine1} {BRAND.addressLine2}, we bring contemporary silhouettes together with time-honoured Nigerian woodworking. Kiln-dried timber, tactile bouclé and linen fabrics, and considered proportions—built to endure.
              </p>
              <p>
                Whether you select from our signature collection or commission something bespoke for your residence, every piece begins with a real conversation.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'contact' })}
              className="mt-7 px-6 py-3 border border-(--border) bg-(--card) text-xs font-medium inline-flex items-center gap-2.5 hover:bg-(--secondary) transition-colors cursor-pointer"
            >
              <span>Come say hello</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </Reveal>

      <div className="bg-(--primary) text-(--primary-foreground) px-[5%] py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium">
            Local hands. Lasting materials.
          </h2>
          <p className="text-xs opacity-85 mt-2">
            Designed in Abuja. Delivered to residences across Nigeria.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="w-fit px-6 py-3 bg-(--background) text-(--foreground) text-xs font-medium inline-flex items-center gap-2.5 hover:opacity-90 cursor-pointer"
        >
          <span>Discover the collection</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
