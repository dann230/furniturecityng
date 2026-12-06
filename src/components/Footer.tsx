import { ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/catalog';
import { RoutePath } from './Header';

interface FooterProps {
  navigate: (next: RoutePath) => void;
}

export function Footer({ navigate }: FooterProps) {
  return (
    <>
      <footer className="px-[5%] pt-14 pb-6 border-t border-(--border) bg-(--background)">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_1.05fr_1fr] gap-9 pb-12">
          {/* Column 1: Brand & WhatsApp CTA */}
          <div>
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="w-36 h-14 overflow-hidden flex items-center justify-center cursor-pointer"
              aria-label="Furniture City Home"
            >
              <img
                src={BRAND.logoSrc}
                alt="Furniture City — Comfort for every residence"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-[1.42] mix-blend-multiply dark:invert dark:mix-blend-screen"
              />
            </button>

            <p className="text-[12px] text-(--muted-foreground) leading-relaxed mt-4 mb-5 max-w-[240px]">
              Comfort for every residence. Handcrafted contemporary furniture tailored in Abuja for homes across Nigeria.
            </p>

            <a
              href={getWhatsAppUrl('Hello Furniture City, I would like to speak with your team.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 pb-1 border-b border-(--foreground) text-[12px] text-(--foreground) hover:text-(--primary) hover:border-(--primary) transition-colors"
            >
              <span>Let’s talk on WhatsApp</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Column 2: Explore */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] uppercase tracking-[0.14em] font-medium text-(--foreground) mb-2">
              Explore
            </h4>
            {[
              { label: 'All furniture', route: { page: 'shop' } as RoutePath },
              { label: 'Made for you', route: { page: 'custom' } as RoutePath },
              { label: 'Our story', route: { page: 'about' } as RoutePath },
              { label: 'Journal', route: { page: 'journal' } as RoutePath },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.route)}
                className="w-fit text-left text-[12px] text-(--muted-foreground) hover:text-(--foreground) transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Column 3: Abuja Showroom */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.14em] font-medium text-(--foreground) mb-4">
              Visit our showroom
            </h4>
            <p className="text-[12px] text-(--muted-foreground) leading-relaxed">
              {BRAND.addressLine1}
              <br />
              {BRAND.addressLine2}
            </p>
            <p className="text-[12px] text-(--muted-foreground) mt-3 mb-4">{BRAND.hours}</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'contact' })}
              className="inline-flex items-center gap-2.5 pb-1 border-b border-(--foreground) text-[12px] text-(--foreground) hover:text-(--primary) hover:border-(--primary) transition-colors cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Column 4: Stay Connected */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] uppercase tracking-[0.14em] font-medium text-(--foreground) mb-2">
              Stay connected
            </h4>
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[12px] text-(--muted-foreground) hover:text-(--foreground) break-all transition-colors"
            >
              {BRAND.email}
            </a>
            <a
              href={`tel:${BRAND.whatsappDigits}`}
              className="text-[12px] text-(--muted-foreground) hover:text-(--foreground) tabular-nums transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[12px] text-(--muted-foreground) hover:text-(--foreground) transition-colors w-fit mt-1"
            >
              <Instagram size={15} />
              <span>{BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="border-t border-(--border) pt-5 flex flex-wrap items-center justify-between gap-4 text-[10px] text-(--muted-foreground)">
          <span>© 2026 Furniture City. Comfort for every residence.</span>
          <span className="hidden sm:inline">Katampe, Abuja · Crafted for Nigerian homes.</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'custom' })}
            className="hover:text-(--foreground) transition-colors cursor-pointer"
          >
            Bespoke commissions
          </button>
        </div>
      </footer>

      {/* Floating WhatsApp Integration Button using +234 916 936 9672 */}
      <a
        href={getWhatsAppUrl('Hello Furniture City, I would love to explore furniture for my home.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Furniture City on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-(--success) text-white text-xs font-medium shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-transform duration-150"
      >
        <MessageCircle size={18} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
