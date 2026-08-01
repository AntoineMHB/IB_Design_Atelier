import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/store';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';

export function FavoritesPage() {
  const { favProducts, favCount } = useStore();

  if (favCount === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 pb-16 pt-40 text-center sm:pt-48">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-cream-100 text-ink-400">
          <Heart className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-serif text-3xl text-ink-900">No favorites yet</h1>
        <p className="mt-3 text-pretty text-ink-500">
          Tap the heart on any piece to save it here for later.
        </p>
        <Link to="/shop" className="mt-6">
          <Button size="lg">Browse the collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-serif text-4xl text-ink-900 sm:text-5xl">Favorites</h1>
          <p className="mt-2 text-sm text-ink-500">{favCount} saved {favCount === 1 ? 'piece' : 'pieces'}</p>
        </div>
        <Link to="/shop" className="group hidden items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-clay-600 sm:flex">
          Keep browsing
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
        {favProducts.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  );
}
