import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Heart, Palette, Globe, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/ProductCard';
import { getFeatured, products, categories } from '@/data/products';

const heroImg =
  'https://images.pexels.com/photos/15867424/pexels-photo-15867424.png?auto=compress&cs=tinysrgb&h=900&w=1400';

const marqueeWords = [
  'African-made',
  'Worldwide shipping',
  'Curated pieces',
  'Concept store — Kigali',
  'Custom furniture',
  'Handcrafted',
];

const values = [
  { icon: Palette, title: 'African-made', text: 'Every piece is crafted by artisans across Rwanda and the continent.' },
  { icon: Heart, title: 'Curated with care', text: 'We select objects that bring warmth, story, and timeless character.' },
  { icon: Truck, title: 'Worldwide shipping', text: 'From Kigali to your doorstep — carefully packed and fully tracked.' },
  { icon: Globe, title: 'Custom orders', text: 'Many pieces can be tailored to your space, scale, and palette.' },
];

export function HomePage() {
  const featured = getFeatured();
  const newArrivals = products.slice(4, 8);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
            <div className="animate-fade-up">
              <Badge variant="soft" className="mb-5">
                Concept store · Kigali, Rwanda
              </Badge>
              <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl text-balance">
                Transforming spaces into{' '}
                <span className="italic text-clay-600">timeless experiences</span>
              </h1>
              <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-ink-500">
                African-made home decor and curated pieces — handcrafted by artisans, shipped
                worldwide. Discover furniture, textiles, and objects made to last a lifetime.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/shop">
                  <Button size="lg">
                    Shop the collection
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="lg">
                    Our story
                  </Button>
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {products.slice(0, 4).map((p) => (
                    <img
                      key={p.id}
                      src={p.image}
                      alt=""
                      className="h-9 w-9 rounded-full border-2 border-cream-50 object-cover"
                    />
                  ))}
                </div>
                <div className="text-sm text-ink-500">
                  <div className="flex items-center gap-1 text-clay-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  Loved by 2,000+ homes worldwide
                </div>
              </div>
            </div>

            <div className="relative animate-scale-in">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream-100 sm:aspect-[5/6]">
                <img
                  src={heroImg}
                  alt="A warm minimalist living room with neutral tones"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-cream-200 bg-cream-50/90 p-5 shadow-lg backdrop-blur sm:block">
                <p className="font-serif text-3xl text-ink-900">9+</p>
                <p className="text-xs text-ink-500">years of craft</p>
              </div>
              <div className="absolute -right-3 top-8 rounded-full bg-ink-900 px-4 py-2 text-xs font-medium text-cream-50 shadow-lg">
                African-made
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="border-y border-cream-200 bg-cream-100 py-4 overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="mx-8 flex items-center gap-8 font-serif text-lg text-ink-400">
                {w}
                <span className="text-clay-400">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="animate-fade-up rounded-2xl border border-cream-200 bg-cream-50 p-6 transition-colors hover:border-clay-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-clay-600">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg text-ink-900">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-clay-500">Featured</p>
            <h2 className="mt-2 font-serif text-3xl text-ink-900 sm:text-4xl">Signature pieces</h2>
          </div>
          <Link to="/shop" className="group hidden items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-clay-600 sm:flex">
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Category strip */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.filter((c) => c !== 'All').map((c, i) => (
            <Link
              key={c}
              to={`/shop?category=${encodeURIComponent(c)}`}
              className="animate-fade-up rounded-full border border-cream-200 bg-cream-50 px-5 py-2.5 text-sm text-ink-700 transition-all hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-clay-700">
          <div className="grid items-center gap-8 p-10 sm:p-16 lg:grid-cols-2">
            <div>
              <Badge variant="accent" className="mb-4">Made to order</Badge>
              <h2 className="font-serif text-3xl leading-tight text-cream-50 sm:text-4xl text-balance">
                Furniture built around your space
              </h2>
              <p className="mt-4 max-w-md text-pretty leading-relaxed text-cream-200">
                Many of our pieces can be customized in size, finish, and material. Tell us about
                your room and we'll craft something made to measure — lead times from two weeks.
              </p>
              <Link to="/contact" className="mt-6 inline-block">
                <Button variant="primary" size="lg" className="bg-cream-50 text-ink-900 hover:bg-cream-100">
                  Request a quotation
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&h=700&w=900"
                alt="Custom wooden furniture"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-clay-500">Just in</p>
            <h2 className="mt-2 font-serif text-3xl text-ink-900 sm:text-4xl">New arrivals</h2>
          </div>
          <Link to="/shop" className="group hidden items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-clay-600 sm:flex">
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {newArrivals.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="mx-auto max-w-3xl px-5 pb-8 sm:px-8">
        <div className="rounded-3xl border border-cream-200 bg-cream-50 p-8 text-center sm:p-12">
          <h2 className="font-serif text-2xl text-ink-900 sm:text-3xl">Questions before you order?</h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-ink-500">
            We answer location, customization, lead times, materials, and delivery — so you can
            order with confidence.
          </p>
          <Link to="/contact" className="mt-6 inline-block">
            <Button variant="outline" size="lg">
              Talk to us
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
