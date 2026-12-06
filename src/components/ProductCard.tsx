import { ArrowRight } from 'lucide-react';
import { formatNaira, Product } from '../data/catalog';
import { ProductVisual } from './MediaFrame';

interface ProductCardProps {
  product: Product;
  onSelect: (id: string) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      className="group text-left flex flex-col w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)"
    >
      <div className="relative w-full aspect-[4/3] bg-(--secondary) overflow-hidden">
        {product.tag && (
          <span className="absolute top-3 left-3 z-10 bg-(--background)/95 text-(--foreground) px-2.5 py-1 text-[10px] tracking-[0.04em]">
            {product.tag}
          </span>
        )}

        <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
          <ProductVisual product={product} />
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:grid place-items-center w-8 h-8 rounded-full bg-(--background) text-(--foreground) absolute bottom-3 right-3 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <ArrowRight size={15} />
        </span>
      </div>

      <div className="pt-3.5 flex items-baseline justify-between gap-3 w-full">
        <div className="min-w-0">
          <h3 className="text-[13px] font-medium text-(--foreground) truncate">{product.name}</h3>
          <p className="text-[11px] text-(--muted-foreground) mt-0.5 truncate">{product.material}</p>
        </div>
        <span className="text-[12px] font-medium text-(--foreground) whitespace-nowrap shrink-0 tabular-nums">
          {product.id === 'zuri' ? `From ${formatNaira(product.price)}` : formatNaira(product.price)}
        </span>
      </div>
    </button>
  );
}
