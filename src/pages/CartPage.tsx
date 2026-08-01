import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/store';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function CartPage() {
  const { cartProducts, cartTotal, setQty, removeFromCart, cartCount } = useStore();
  const shipping = cartTotal > 0 ? 25 : 0;
  const total = cartTotal + shipping;

  if (cartCount === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 pb-16 pt-40 text-center sm:pt-48">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-cream-100 text-ink-400">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-serif text-3xl text-ink-900">Your cart is empty</h1>
        <p className="mt-3 text-pretty text-ink-500">
          Discover handcrafted pieces made by artisans across Africa.
        </p>
        <Link to="/shop" className="mt-6">
          <Button size="lg">Browse the collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <h1 className="font-serif text-4xl text-ink-900 sm:text-5xl">Your cart</h1>
      <p className="mt-2 text-sm text-ink-500">{cartCount} {cartCount === 1 ? 'piece' : 'pieces'}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="divide-y divide-cream-200 border-y border-cream-200">
            {cartProducts.map(({ product, qty }) => (
              <div key={product.id} className="flex gap-4 py-6">
                <Link to={`/product/${product.id}`} className="shrink-0">
                  <div className="h-28 w-24 overflow-hidden rounded-xl bg-cream-100">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.15em] text-ink-400">{product.category}</p>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="mt-0.5 font-serif text-lg text-ink-900 hover:text-clay-600">{product.name}</h3>
                      </Link>
                    </div>
                    <p className="font-serif text-lg text-ink-900">{formatPrice(product.price * qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center rounded-full border border-cream-200 bg-cream-50">
                      <button
                        onClick={() => setQty(product.id, qty - 1)}
                        className="grid h-9 w-9 place-items-center rounded-full text-ink-600 hover:bg-cream-100"
                        aria-label="Decrease"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-ink-900">{qty}</span>
                      <button
                        onClick={() => setQty(product.id, qty + 1)}
                        className="grid h-9 w-9 place-items-center rounded-full text-ink-600 hover:bg-cream-100"
                        aria-label="Increase"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 rounded-3xl border border-cream-200 bg-cream-50 p-6">
            <h2 className="font-serif text-xl text-ink-900">Order summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-ink-600">
                <dt>Subtotal</dt>
                <dd>{formatPrice(cartTotal)}</dd>
              </div>
              <div className="flex justify-between text-ink-600">
                <dt>Shipping (worldwide)</dt>
                <dd>{formatPrice(shipping)}</dd>
              </div>
              <div className="border-t border-cream-200 pt-3 flex justify-between font-serif text-lg text-ink-900">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <Link to="/checkout" className="mt-5 block">
              <Button size="lg" className="w-full">
                Checkout
                <ArrowRight className="h-4.5 w-4.5" />
              </Button>
            </Link>
            <Link to="/shop" className="mt-3 block text-center text-sm text-ink-500 hover:text-ink-900">
              Continue shopping
            </Link>
            <p className="mt-4 text-center text-xs text-ink-400">
              Shipping calculated at checkout. Customs duties may apply.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
