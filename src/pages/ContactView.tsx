import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/catalog';

export function ContactView() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <div className="px-[5%] pt-12 pb-8">
        <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
          Good conversations start here
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-medium mt-3 mb-3">
          Let’s talk.
        </h1>
        <p className="text-xs sm:text-[13px] text-(--muted-foreground) max-w-md leading-relaxed">
          A question, an interior idea, or a residence you’re furnishing. Visit our Katampe showroom or reach out directly.
        </p>
      </div>

      <div className="px-[5%] pb-16 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
        {sent ? (
          <div className="border border-(--border) bg-(--card) p-10 text-center">
            <CheckCircle2 size={36} className="mx-auto text-(--success)" />
            <h2 className="font-display text-3xl font-medium mt-4 mb-2">Message received.</h2>
            <p className="text-xs text-(--muted-foreground) max-w-sm mx-auto leading-relaxed">
              Our Abuja team will reply to the email you shared. For an immediate response, chat with us directly on WhatsApp.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-xs">
              <span>Your name</span>
              <input
                name="name"
                type="text"
                required
                minLength={2}
                className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span>Email address</span>
              <input
                name="email"
                type="email"
                required
                className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
              />
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1.5 text-xs">
              <span>What’s on your mind?</span>
              <textarea
                name="message"
                rows={5}
                required
                minLength={10}
                placeholder="Tell us about the piece, room, or residence you are furnishing..."
                className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
              />
            </label>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="px-6 py-3.5 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
              >
                <span>Send your message</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </form>
        )}

        <aside className="bg-(--secondary) p-6 sm:p-7 border border-(--border)">
          <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
            Visit our showroom
          </p>
          <h2 className="font-display text-3xl font-medium mt-2 mb-4">
            A little closer to home.
          </h2>

          <div className="flex items-start gap-2.5 text-xs text-(--muted-foreground) leading-relaxed mb-4">
            <MapPin size={15} className="text-(--primary) shrink-0 mt-0.5" />
            <span>
              {BRAND.addressLine1}
              <br />
              {BRAND.addressLine2}
            </span>
          </div>

          <div className="flex justify-between py-3 border-y border-(--border) text-xs">
            <span>Monday–Saturday</span>
            <span>8:30 AM–6:00 PM</span>
          </div>

          <div className="space-y-1.5 my-4 text-xs text-(--muted-foreground)">
            <div>
              <a href={`tel:${BRAND.whatsappDigits}`} className="hover:text-(--foreground) tabular-nums">
                {BRAND.phoneDisplay}
              </a>
            </div>
            <div>
              <a href={`mailto:${BRAND.email}`} className="hover:text-(--foreground) break-all">
                {BRAND.email}
              </a>
            </div>
            <div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-(--foreground)"
              >
                <Instagram size={14} />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          <a
            href={getWhatsAppUrl('Hello Furniture City, I would like to speak with your Abuja showroom team.')}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3.5 px-5 bg-(--success) text-white text-xs font-medium inline-flex items-center justify-center gap-2 hover:opacity-95"
          >
            <MessageCircle size={15} />
            <span>Chat on WhatsApp</span>
          </a>

          <p className="text-[11px] text-(--muted-foreground) mt-4 leading-relaxed">
            From Abuja to Lagos, Port Harcourt, Kano, Uyo, and beyond—we deliver nationwide.
          </p>
        </aside>
      </div>
    </div>
  );
}
