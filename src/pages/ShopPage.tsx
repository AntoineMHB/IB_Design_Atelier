import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search } from 'lucide-react';
import { products, categories } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { cn } from '@/lib/utils';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') ?? 'All';
  const [sort, setSort] = useState<SortKey>('featured');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) => activeCategory === 'All' || p.category === activeCategory,
    );
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [activeCategory, query, sort]);

  const setCategory = (c: string) => {
    if (c === 'All') setParams({});
    else setParams({ category: c });
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-clay-500">The collection</p>
        <h1 className="mt-2 font-serif text-4xl text-ink-900 sm:text-5xl">Shop all pieces</h1>
        <p className="mt-4 text-pretty leading-relaxed text-ink-500">
          Every object is made by hand in Rwanda and across Africa. Browse by category, or search
          for something specific — then add it to your cart or favorites.
        </p>
      </header>

      {/* Controls */}
      <div className="mt-10 flex flex-col gap-4 border-b border-cream-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all',
                activeCategory === c
                  ? 'bg-ink-900 text-cream-50'
                  : 'border border-cream-200 text-ink-600 hover:border-ink-400 hover:text-ink-900',
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces…"
              className="w-full rounded-full border border-cream-200 bg-cream-50 py-2.5 pl-9 pr-4 text-sm text-ink-800 placeholder:text-ink-400 transition-colors focus:border-clay-400 focus:outline-none sm:w-56"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-ink-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-cream-200 bg-cream-50 px-4 py-2.5 text-sm text-ink-800 transition-colors focus:border-clay-400 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>
        </div>
      </div>

      <p className="mt-5 text-sm text-ink-400">{filtered.length} pieces</p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-cream-300 py-24 text-center">
          <p className="font-serif text-2xl text-ink-700">No pieces found</p>
          <p className="mt-2 text-sm text-ink-400">Try a different search or category.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
