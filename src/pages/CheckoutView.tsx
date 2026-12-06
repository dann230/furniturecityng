import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { formatNaira, getWhatsAppUrl, PRODUCTS } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { CartItem } from './CartView';

interface CheckoutViewProps {
  items: CartItem[];
  onClearCart: () => void;
  navigate: (next: RoutePath) => void;
}

export function CheckoutView({ items, onClearCart, navigate }: CheckoutViewProps) {
  const [confirmation, setConfirmation] = useState<{ reference: string; total: number } | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  const subtotal = items.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p?.price ?? 0) * item.quantity;
  }, 0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const reference = `FC-${Math.floor(10000 + Math.random() * 90000)}`;
      setConfirmation({ reference, total: subtotal });
      onClearCart();
      setSubmitting(false);
    }, 350);
  };

  if (confirmation) {
    return (
      <div className="max-w-xl mx-auto py-20 px-[5%] text-center">
        <CheckCircle2 size={44} className="mx-auto text-(--success)" />
        <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground) mt-6">
          Thank you for choosing Furniture City
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mt-3 mb-4">
          A beautiful home starts here.
        </h1>
        <p className="text-xs sm:text-[13px] text-(--muted-foreground) mb-2">
          Your order request <strong className="text-(--foreground)">{confirmation.reference}</strong> has been received.
        </p>
        <p className="text-xs sm:text-[13px] text-(--muted-foreground) leading-relaxed mb-7">
          Furniture subtotal: <span className="tabular-nums font-medium text-(--foreground)">{formatNaira(confirmation.total)}</span>. Our Katampe studio team will confirm availability, delivery charges, and payment arrangements with you.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl(
              `Hello Furniture City, please confirm my order ${confirmation.reference}. Subtotal: ${formatNaira(confirmation.total)}.`
            )}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 bg-(--success) text-white text-xs font-medium inline-flex items-center gap-2"
          >
            <MessageCircle size={15} />
            <span>Follow up on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="px-5 py-3 border border-(--border) text-xs font-medium hover:bg-(--secondary) cursor-pointer"
          >
            Keep exploring
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-20 px-[5%] text-center">
        <h2 className="font-display text-3xl font-medium">Your bag is empty.</h2>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="mt-5 px-5 py-2.5 bg-(--primary) text-(--primary-foreground) text-xs cursor-pointer"
        >
          Find your first piece
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="px-[5%] pt-12 pb-8">
        <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
          No account needed
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-medium mt-3 mb-3">
          Make yourself at home.
        </h1>
        <p className="text-xs sm:text-[13px] text-(--muted-foreground) max-w-md">
          Tell us where your furniture is going. Our Abuja team will take it from here.
        </p>
      </div>

      <div className="px-[5%] pb-16 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: 'name', label: 'Full name', type: 'text', required: true },
            { name: 'phone', label: 'Phone number', type: 'tel', required: true },
            { name: 'email', label: 'Email address', type: 'email', required: true },
            { name: 'whatsapp', label: 'WhatsApp number (optional)', type: 'tel', required: false },
            { name: 'address', label: 'Delivery address', type: 'text', required: true, full: true },
            { name: 'city', label: 'City', type: 'text', required: true },
            { name: 'state', label: 'State', type: 'text', required: true },
          ].map((field) => (
            <label
              key={field.name}
              className={`flex flex-col gap-1.5 text-xs ${field.full ? 'sm:col-span-2' : ''}`}
            >
              <span>{field.label}</span>
              <input
                name={field.name}
                type={field.type}
                required={field.required}
                className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
              />
            </label>
          ))}

          <label className="sm:col-span-2 flex flex-col gap-1.5 text-xs">
            <span>Delivery notes (optional)</span>
            <textarea
              name="notes"
              rows={3}
              className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
            />
          </label>

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3.5 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center gap-2 hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              <span>{submitting ? 'Sending your request…' : 'Send order request'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </form>

        <aside className="bg-(--secondary) p-6 sm:p-7 border border-(--border)">
          <h2 className="font-display text-3xl font-medium mb-4">Your furniture</h2>
          {items.map((item) => {
            const p = PRODUCTS.find((x) => x.id === item.id);
            if (!p) return null;
            return (
              <div
                key={`${item.id}-${item.colour}`}
                className="flex justify-between gap-4 py-3 border-b border-(--border) text-xs"
              >
                <span>
                  {p.name} × {item.quantity}
                  <br />
                  <small className="text-(--muted-foreground)">{item.colour}</small>
                </span>
                <span className="tabular-nums font-medium">
                  {formatNaira(p.price * item.quantity)}
                </span>
              </div>
            );
          })}

          <div className="flex justify-between py-4 text-sm font-medium">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatNaira(subtotal)}</span>
          </div>

          <p className="text-[11px] text-(--muted-foreground) leading-relaxed">
            Delivery is quoted separately for your location. Your request is not an instant charge—our Abuja team will reach out to confirm before any payment.
          </p>
        </aside>
      </div>
    </div>
  );
}
