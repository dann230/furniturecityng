import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { FinishOption, formatNaira, getWhatsAppUrl, PRODUCTS } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { ProductVisual } from '../components/MediaFrame';

export interface CartItem {
  id: string;
  colour: FinishOption;
  quantity: number;
}

interface CartViewProps {
  items: CartItem[];
  onUpdateQty: (id: string, colour: FinishOption, quantity: number) => void;
  onRemove: (id: string, colour: FinishOption) => void;
  navigate: (next: RoutePath) => void;
}

export function CartView({ items, onUpdateQty, onRemove, navigate }: CartViewProps) {
  const subtotal = items.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  if (items.length === 0) {
    return (
      <div className="py-24 px-[5%] text-center">
        <ShoppingBag size={34} strokeWidth={1.3} className="mx-auto text-(--muted-foreground)" />
        <h1 className="font-display text-4xl font-medium mt-4 mb-2">
          A little room for something lovely.
        </h1>
        <p className="text-xs text-(--muted-foreground) mb-6">
          Your bag is waiting for its first piece.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="px-6 py-3 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Explore the collection</span>
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  const whatsappSummary = `Hello Furniture City, I would like to order: ${items
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return `${p?.name} (${item.colour}) × ${item.quantity}`;
    })
    .join(', ')}. Estimated subtotal: ${formatNaira(subtotal)}. Please confirm availability and delivery.`;

  return (
    <div className="px-[5%] py-12">
      <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
        Your selection
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-medium mt-2 mb-8">
        Your furniture bag.
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14 items-start">
        <div className="border-t border-(--border)">
          {items.map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.id);
            if (!product) return null;
            return (
              <div
                key={`${item.id}-${item.colour}`}
                className="grid grid-cols-[90px_1fr_auto] sm:grid-cols-[110px_1fr_auto] items-center gap-4 sm:gap-6 py-5 border-b border-(--border)"
              >
                <div className="w-[90px] sm:w-[110px] aspect-square bg-(--secondary) overflow-hidden">
                  <ProductVisual product={product} finishTint={item.colour} />
                </div>

                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', id: product.id })}
                    className="text-sm font-medium text-left hover:text-(--primary) cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="text-[11px] text-(--muted-foreground) mt-0.5">
                    Finish: {item.colour} · {product.dimensions}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      onClick={() => onUpdateQty(item.id, item.colour, item.quantity - 1)}
                      className="w-8 h-8 border border-(--border) inline-flex items-center justify-center hover:bg-(--secondary) cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-xs w-5 text-center tabular-nums">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      disabled={item.quantity >= 20}
                      onClick={() => onUpdateQty(item.id, item.colour, item.quantity + 1)}
                      className="w-8 h-8 border border-(--border) inline-flex items-center justify-center hover:bg-(--secondary) disabled:opacity-40 cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => onRemove(item.id, item.colour)}
                      className="ml-2 text-(--muted-foreground) hover:text-(--destructive) p-1.5 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="text-xs sm:text-sm font-medium tabular-nums">
                  {formatNaira(product.price * item.quantity)}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="mt-6 inline-flex items-center gap-2 pb-1 border-b border-(--foreground) text-xs hover:text-(--primary) cursor-pointer"
          >
            <span>Continue exploring</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <aside className="bg-(--secondary) p-6 sm:p-7 border border-(--border)">
          <h2 className="font-display text-3xl font-medium mb-4">Your selection</h2>

          <div className="flex justify-between py-3 border-b border-(--border) text-xs">
            <span>Subtotal</span>
            <span className="font-medium tabular-nums">{formatNaira(subtotal)}</span>
          </div>

          <div className="flex justify-between py-3 border-b border-(--border) text-xs">
            <span>Delivery</span>
            <span className="text-(--muted-foreground)">Confirmed by our Abuja team</span>
          </div>

          <p className="text-[11px] text-(--muted-foreground) leading-relaxed my-4">
            Delivery fees and production lead times are confirmed before payment. No online payment is charged immediately.
          </p>

          <button
            type="button"
            onClick={() => navigate({ page: 'checkout' })}
            className="w-full py-3.5 px-5 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
          >
            <span>Request your order</span>
            <ArrowRight size={14} />
          </button>

          <a
            href={getWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noreferrer"
            className="w-full mt-3 py-3.5 px-5 border border-(--border) bg-(--background) text-(--foreground) text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-(--card)"
          >
            <MessageCircle size={15} className="text-(--success)" />
            <span>Order on WhatsApp</span>
          </a>
        </aside>
      </div>
    </div>
  );
}
