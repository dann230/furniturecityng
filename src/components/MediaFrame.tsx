import { useState } from 'react';
import { Product } from '../data/catalog';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  style?: React.CSSProperties;
}

export function MediaImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  style,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-(--secondary) text-(--muted-foreground) p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="mb-2 opacity-60"
        >
          <path d="M4 13V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" />
          <path d="M2 13h20v4H2z" />
          <path d="M5 17v3M19 17v3" />
        </svg>
        <span className="text-xs font-medium tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}

interface ProductVisualProps {
  product: Product;
  className?: string;
  imgClassName?: string;
  finishTint?: 'Natural' | 'Walnut' | 'Olive';
}

export function ProductVisual({
  product,
  className = '',
  imgClassName = '',
  finishTint,
}: ProductVisualProps) {
  const filterMap = {
    Natural: 'brightness(1.03) saturate(0.95)',
    Walnut: 'brightness(0.92) contrast(1.06) sepia(0.14)',
    Olive: 'brightness(0.96) hue-rotate(12deg) saturate(0.88)',
  };

  if (product.image) {
    return (
      <MediaImage
        src={product.image}
        alt={product.name}
        className={`w-full h-full object-cover ${imgClassName}`}
        style={finishTint ? { filter: filterMap[finishTint] } : undefined}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col justify-between p-6 bg-(--secondary) text-(--foreground) select-none ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-(--muted-foreground)">
        <span>Studio Elevation</span>
        <span className="tabular-nums">{product.dimensions}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-4">
        <ArchitecturalPlate type={product.plateType ?? 'console'} />
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-(--border) text-[11px] text-(--muted-foreground)">
        <span>{product.material}</span>
        <span>Abuja Workshop</span>
      </div>
    </div>
  );
}

function ArchitecturalPlate({ type }: { type: NonNullable<Product['plateType']> }) {
  if (type === 'console') {
    return (
      <svg viewBox="0 0 260 120" className="w-full max-w-[230px] text-(--primary)" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="20" y="34" width="220" height="48" rx="2" fill="currentColor" fillOpacity="0.06" />
        <line x1="20" y1="34" x2="240" y2="34" strokeWidth="2.2" />
        {[40, 52, 64, 76, 88, 100, 148, 160, 172, 184, 196, 208, 220].map((x) => (
          <line key={x} x1={x} y1="40" x2={x} y2="76" strokeOpacity="0.55" />
        ))}
        <rect x="112" y="40" width="26" height="36" rx="1" strokeOpacity="0.65" />
        <line x1="34" y1="82" x2="34" y2="104" strokeWidth="2" />
        <line x1="226" y1="82" x2="226" y2="104" strokeWidth="2" />
        <line x1="130" y1="82" x2="130" y2="104" strokeWidth="1.5" strokeOpacity="0.6" />
      </svg>
    );
  }

  if (type === 'sidetable') {
    return (
      <svg viewBox="0 0 180 140" className="w-full max-w-[165px] text-(--primary)" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="90" cy="34" rx="52" ry="12" fill="currentColor" fillOpacity="0.08" />
        <path d="M38 34v10c0 6.6 23.3 12 52 12s52-5.4 52-12V34" />
        <line x1="66" y1="55" x2="66" y2="112" strokeWidth="2" />
        <line x1="114" y1="55" x2="114" y2="112" strokeWidth="2" />
        <line x1="90" y1="56" x2="90" y2="118" strokeWidth="1.5" strokeOpacity="0.65" />
        <ellipse cx="90" cy="114" rx="34" ry="7" strokeOpacity="0.5" />
      </svg>
    );
  }

  if (type === 'diningset') {
    return (
      <svg viewBox="0 0 260 130" className="w-full max-w-[235px] text-(--primary)" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="44" y="54" width="172" height="10" rx="2" fill="currentColor" fillOpacity="0.1" />
        <line x1="62" y1="64" x2="58" y2="112" strokeWidth="2" />
        <line x1="198" y1="64" x2="202" y2="112" strokeWidth="2" />
        <path d="M24 38v74M24 68h24v44" strokeOpacity="0.7" />
        <path d="M236 38v74M236 68h-24v44" strokeOpacity="0.7" />
        <path d="M84 36h22v18H84zM119 36h22v18h-22zM154 36h22v18h-22z" strokeOpacity="0.45" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 130" className="w-full max-w-[230px] text-(--primary)" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="28" y="42" width="204" height="10" rx="1.5" fill="currentColor" fillOpacity="0.1" />
      <rect x="38" y="52" width="84" height="22" fill="currentColor" fillOpacity="0.04" />
      <rect x="138" y="52" width="84" height="22" fill="currentColor" fillOpacity="0.04" />
      <line x1="72" y1="63" x2="88" y2="63" strokeWidth="2" />
      <line x1="172" y1="63" x2="188" y2="63" strokeWidth="2" />
      <line x1="38" y1="74" x2="34" y2="114" strokeWidth="2" />
      <line x1="222" y1="74" x2="226" y2="114" strokeWidth="2" />
    </svg>
  );
}
