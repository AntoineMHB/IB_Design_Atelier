import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingBag, Truck, Check, Minus, Plus } from 'lucide-react';
import { getProduct, products } from '@/data/products';
import { useStore } from '@/store/store';
import { formatPrice, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/ProductCard';

export function ProductPage() {
  const { id } = useParams();
  const product = id ? getProduct(id) : undefined;
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <Navigate to="/shop" replace />;

  const fav = isFavorite(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm text-ink-500 transition-colors hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" />
        Back to shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div className="animate-fade-in">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream-100">
            <img
              src={product.images[activeImg]}
              alt={product.name}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
            {product.badge && (
              <div className="absolute left-4 top-4">
                <Badge>{product.badge}</Badge>
              </div>
            )}
          </div>
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cn(
                  'h-20 w-16 overflow-hidden rounded-xl border-2 transition-all',
                  activeImg === i ? 'border-ink-900' : 'border-transparent opacity-70 hover:opacity-100',
                )}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="animate-fade-up lg:pt-2">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-clay-500">{product.category}</p>
          <h1 className="mt-2 font-serif text-3xl text-ink-900 sm:text-4xl">{product.name}</h1>
          <p className="mt-4 font-serif text-2xl text-ink-900">{formatPrice(product.price)}</p>

          <p className="mt-5 max-w-prose text-pretty leading-relaxed text-ink-600">{product.description}</p>

          {/* Quick facts */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Fact label="Lead time" value={product.leadTime} />
            <Fact label="Customizable" value={product.customizable ? 'Yes' : 'No'} />
          </div>

          {/* Materials */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-400">Materials</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <span key={m} className="rounded-full bg-cream-100 px-3 py-1.5 text-sm text-ink-700">{m}</span>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-400">Details</p>
            <ul className="mt-2.5 space-y-2">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-ink-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity + actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-cream-200 bg-cream-50">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-11 w-11 place-items-center rounded-full text-ink-600 transition-colors hover:bg-cream-100"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium text-ink-900">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="grid h-11 w-11 place-items-center rounded-full text-ink-600 transition-colors hover:bg-cream-100"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button size="lg" onClick={handleAdd} className="flex-1 sm:flex-none">
              {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
              {added ? 'Added to cart' : 'Add to cart'}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => toggleFavorite(product.id)}
              className={cn(fav && 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700')}
            >
              <Heart className={cn('h-5 w-5', fav && 'fill-current')} />
              {fav ? 'Saved' : 'Save'}
            </Button>
          </div>

          {/* Shipping note */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-cream-200 bg-cream-50 p-4">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-clay-500" />
            <p className="text-sm leading-relaxed text-ink-600">
              Worldwide shipping from Kigali. Made-to-order pieces ship within {product.leadTime}.
              {product.customizable && ' Need a custom size or finish? '} 
              {product.customizable && (
                <Link to="/contact" className="font-medium text-clay-600 underline underline-offset-2">
                  Request a quotation
                </Link>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-2xl text-ink-900 sm:text-3xl">You may also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-cream-200 bg-cream-50 px-4 py-3">
      <p className="text-xs uppercase tracking-wide text-ink-400">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-ink-900">{value}</p>
    </div>
  );
}
