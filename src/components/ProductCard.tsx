import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/data/products';
import { useStore } from '@/store/store';
import { formatPrice, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const fav = isFavorite(product.id);

  return (
    <div
      className="group relative animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 60, 480)}ms` }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cream-100">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.badge && (
            <div className="absolute left-3 top-3">
              <Badge variant="default">{product.badge}</Badge>
            </div>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(product.id);
            }}
            className={cn(
              'absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass transition-all duration-300 hover:scale-110',
              fav ? 'text-red-500' : 'text-ink-700',
            )}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={cn('h-4.5 w-4.5', fav && 'fill-current')} />
          </button>
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product.id);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink-900/90 py-2.5 text-xs font-medium text-cream-50 backdrop-blur transition-colors hover:bg-ink-900"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to cart
            </button>
          </div>
        </div>
      </Link>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.15em] text-ink-400">{product.category}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="mt-0.5 font-serif text-base text-ink-900 transition-colors hover:text-clay-600">
              {product.name}
            </h3>
          </Link>
        </div>
        <p className="shrink-0 font-serif text-base text-ink-900">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
}
