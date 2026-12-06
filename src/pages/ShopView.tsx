import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, RoomCategory } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

interface ShopViewProps {
  initialRoom?: string;
  onSelectProduct: (id: string) => void;
}

const ROOMS: RoomCategory[] = ['All furniture', 'Living room', 'Dining', 'Bedroom', 'Workspace'];

export function ShopView({ initialRoom, onSelectProduct }: ShopViewProps) {
  const validRoom = ROOMS.includes(initialRoom as RoomCategory)
    ? (initialRoom as RoomCategory)
    : 'All furniture';

  const [selectedRoom, setSelectedRoom] = useState<RoomCategory>(validRoom);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'low' | 'high'>('featured');
  const [maxPrice, setMaxPrice] = useState<string>('all');
  const [materialFilter, setMaterialFilter] = useState<string>('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchRoom = selectedRoom === 'All furniture' || item.category === selectedRoom;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.material.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = maxPrice === 'all' || item.price <= Number(maxPrice);
      const matchMaterial =
        materialFilter === 'all' || item.material.toLowerCase().includes(materialFilter);
      return matchRoom && matchSearch && matchPrice && matchMaterial;
    }).sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      return 0;
    });
  }, [selectedRoom, searchQuery, sortBy, maxPrice, materialFilter]);

  const resetFilters = () => {
    setSelectedRoom('All furniture');
    setSearchQuery('');
    setMaxPrice('all');
    setMaterialFilter('all');
    setSortBy('featured');
  };

  return (
    <div>
      <Reveal>
        <div className="px-[5%] pt-12 pb-8">
          <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
            Considered design. Everyday living.
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium mt-3 mb-3">
            The collection.
          </h1>
          <p className="text-xs sm:text-[13px] text-(--muted-foreground) max-w-md leading-relaxed">
            Honest materials, thoughtful proportions, and lasting Nigerian craftsmanship from our Abuja studio.
          </p>
        </div>
      </Reveal>

      {/* Toolbar */}
      <div className="px-[5%] pb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {ROOMS.map((room) => (
            <button
              key={room}
              type="button"
              onClick={() => setSelectedRoom(room)}
              className={`px-3.5 py-2 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                selectedRoom === room
                  ? 'bg-(--primary) text-(--primary-foreground) font-medium'
                  : 'bg-(--secondary)/70 text-(--foreground) hover:bg-(--secondary)'
              }`}
            >
              {room}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 border-b border-(--border) px-1 py-1.5 focus-within:border-(--primary)">
            <Search size={15} className="text-(--muted-foreground)" />
            <input
              type="text"
              aria-label="Search furniture"
              placeholder="Find your piece"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-xs w-36 sm:w-44 placeholder:text-(--muted-foreground)"
            />
          </label>

          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-label="Toggle filters"
            aria-expanded={filtersOpen}
            className={`w-9 h-9 inline-flex items-center justify-center border transition-colors cursor-pointer ${
              filtersOpen
                ? 'border-(--primary) bg-(--secondary) text-(--foreground)'
                : 'border-(--border) text-(--foreground) hover:bg-(--secondary)'
            }`}
          >
            <SlidersHorizontal size={15} />
          </button>

          <select
            aria-label="Sort furniture"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'low' | 'high')}
            className="border border-(--border) bg-(--card) text-(--foreground) px-3 py-2 text-xs outline-none cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      {/* Expandable Filter Row */}
      {filtersOpen && (
        <div className="px-[5%] pb-5 flex flex-wrap items-center gap-3 text-xs">
          <select
            aria-label="Price range"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border border-(--border) bg-(--card) text-(--foreground) px-3 py-2 outline-none cursor-pointer"
          >
            <option value="all">All prices</option>
            <option value="200000">Under ₦200,000</option>
            <option value="400000">Under ₦400,000</option>
            <option value="600000">Under ₦600,000</option>
          </select>

          <select
            aria-label="Material filter"
            value={materialFilter}
            onChange={(e) => setMaterialFilter(e.target.value)}
            className="border border-(--border) bg-(--card) text-(--foreground) px-3 py-2 outline-none cursor-pointer"
          >
            <option value="all">All materials</option>
            <option value="oak">Oak</option>
            <option value="walnut">Walnut</option>
            <option value="teak">Teak</option>
            <option value="mahogany">Mahogany</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="text-(--muted-foreground) hover:text-(--foreground) underline underline-offset-4 px-2 py-1 cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}

      <div className="px-[5%] pb-5 text-[11px] text-(--muted-foreground) tabular-nums">
        {filteredProducts.length} thoughtfully made {filteredProducts.length === 1 ? 'piece' : 'pieces'}
      </div>

      {/* Grid */}
      <div className="px-[5%] pb-16">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-(--border) bg-(--card)">
            <h2 className="font-display text-3xl font-medium">No pieces found.</h2>
            <p className="text-xs text-(--muted-foreground) mt-2 mb-5">
              Try another room, material, or price range.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 border border-(--border) text-xs font-medium hover:bg-(--secondary) transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
