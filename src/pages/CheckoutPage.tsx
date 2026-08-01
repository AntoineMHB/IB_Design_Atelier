import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useStore } from '@/store/store';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function CheckoutPage() {
  const { cartProducts, cartTotal, cartCount, clearCart } = useStore();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);
  const shipping = cartTotal > 0 ? 25 : 0;
  const total = cartTotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
    setTimeout(() => navigate('/'), 3500);
  };

  if (placed) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-5 pb-16 pt-40 text-center sm:pt-48">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-clay-500 text-cream-50 animate-scale-in">
          <Check className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-serif text-3xl text-ink-900">Order received</h1>
        <p className="mt-3 text-pretty text-ink-500">
          Thank you. We have sent a confirmation to your email and will reach out shortly with
          shipping details. Your pieces are being prepared with care.
        </p>
        <Link to="/" className="mt-6">
          <Button variant="outline" size="lg">Back to home</Button>
        </Link>
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 pb-16 pt-40 text-center sm:pt-48">
        <h1 className="font-serif text-3xl text-ink-900">Nothing to check out</h1>
        <p className="mt-3 text-ink-500">Your cart is empty.</p>
        <Link to="/shop" className="mt-6">
          <Button size="lg">Browse the collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <Link to="/cart" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" />
        Back to cart
      </Link>
      <h1 className="mt-4 font-serif text-4xl text-ink-900 sm:text-5xl">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Contact */}
          <section className="rounded-3xl border border-cream-200 bg-cream-50 p-6 sm:p-8">
            <h2 className="font-serif text-xl text-ink-900">Contact</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name"><Input required placeholder="Inès Kabera" /></Field>
              <Field label="Email"><Input type="email" required placeholder="you@email.com" /></Field>
              <Field label="Phone"><Input required placeholder="+250 …" /></Field>
            </div>
          </section>

          {/* Shipping */}
          <section className="rounded-3xl border border-cream-200 bg-cream-50 p-6 sm:p-8">
            <h2 className="font-serif text-xl text-ink-900">Shipping address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Street address"><Input required placeholder="123 Main Street, Apt 4" /></Field>
              </div>
              <Field label="City"><Input required placeholder="Kigali" /></Field>
              <Field label="Postal code"><Input required placeholder="00000" /></Field>
              <Field label="Country"><Input required placeholder="Rwanda" /></Field>
              <Field label="Region (optional)"><Input placeholder="Kigali Province" /></Field>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-3xl border border-cream-200 bg-cream-50 p-6 sm:p-8">
            <h2 className="font-serif text-xl text-ink-900">Payment</h2>
            <p className="mt-1 text-xs text-ink-400">This is a demo — no real payment is processed.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Card number"><Input required inputMode="numeric" placeholder="4242 4242 4242 4242" /></Field>
              </div>
              <Field label="Expiry"><Input required placeholder="MM / YY" /></Field>
              <Field label="CVC"><Input required inputMode="numeric" placeholder="123" /></Field>
            </div>
          </section>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 rounded-3xl border border-cream-200 bg-cream-50 p-6">
            <h2 className="font-serif text-xl text-ink-900">Your order</h2>
            <div className="mt-4 space-y-3">
              {cartProducts.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-cream-100">
                    <img src={product.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink-900">{product.name}</p>
                    <p className="text-xs text-ink-400">Qty {qty}</p>
                  </div>
                  <p className="text-sm text-ink-700">{formatPrice(product.price * qty)}</p>
                </div>
              ))}
            </div>
            <dl className="mt-5 space-y-2.5 border-t border-cream-200 pt-4 text-sm">
              <div className="flex justify-between text-ink-600">
                <dt>Subtotal</dt><dd>{formatPrice(cartTotal)}</dd>
              </div>
              <div className="flex justify-between text-ink-600">
                <dt>Shipping</dt><dd>{formatPrice(shipping)}</dd>
              </div>
              <div className="border-t border-cream-200 pt-2.5 flex justify-between font-serif text-lg text-ink-900">
                <dt>Total</dt><dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <Button type="submit" size="lg" className="mt-5 w-full">
              Place order
            </Button>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-400">
              <ShieldCheck className="h-4 w-4" />
              Secure checkout — your data is protected
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">{label}</span>
      {children}
    </label>
  );
}
