import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, Leaf, Users, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const pillars = [
  { icon: Hammer, title: 'Made by hand', text: 'Every piece is shaped by a person, not a machine. We celebrate the imperfections that prove it.' },
  { icon: Leaf, title: 'Natural materials', text: 'Sisal, hardwood, clay, wool, brass — sourced locally and finished with natural oils and dyes.' },
  { icon: Users, title: 'Artisan partnerships', text: 'We work directly with women cooperatives and independent makers across Rwanda and Africa.' },
  { icon: Globe, title: 'Worldwide shipping', text: 'From our Kigali concept store to homes on every continent — carefully packed and tracked.' },
];

const timeline = [
  { year: '2016', title: 'A workshop opens', text: 'IB Design begins as a small studio in Kigali, crafting furniture for local homes.' },
  { year: '2019', title: 'The concept store', text: 'We open our doors on KG 599 Street — a space to experience curated African decor.' },
  { year: '2022', title: 'Going global', text: 'Worldwide shipping begins, bringing Rwandan craft to homes across the world.' },
  { year: 'Today', title: 'A growing collective', text: 'We partner with 40+ artisans and ship to 30+ countries — and we are just beginning.' },
];

export function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
            <div className="animate-fade-up">
              <Badge variant="soft" className="mb-5">Our story</Badge>
              <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl text-balance">
                African-made, <span className="italic text-clay-600">made to last</span>
              </h1>
              <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-ink-500">
                IB Design is a concept store and workshop in Kigali, Rwanda. We curate and craft
                home decor that carries the warmth, texture, and story of African craft — and ship
                it to homes around the world.
              </p>
              <Link to="/shop" className="mt-8 inline-block">
                <Button size="lg">
                  Explore the collection
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
              </Link>
            </div>
            <div className="relative animate-scale-in">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-cream-100">
                <img
                  src="https://images.pexels.com/photos/7166931/pexels-photo-7166931.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
                  alt="A warm minimalist interior"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission quote */}
      <section className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8 sm:py-16">
        <p className="font-serif text-2xl leading-relaxed text-ink-800 sm:text-3xl text-balance">
          “We believe a home should feel like a story — one told through the hands that made each
          object, and the spaces they transform.”
        </p>
        <p className="mt-5 text-sm uppercase tracking-[0.15em] text-ink-400">— IB Design, Kigali</p>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="animate-fade-up rounded-2xl border border-cream-200 bg-cream-50 p-6 transition-colors hover:border-clay-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-clay-600">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg text-ink-900">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="font-serif text-3xl text-ink-900 sm:text-4xl">Our journey</h2>
        <div className="mt-10 space-y-8 border-l border-cream-200 pl-6">
          {timeline.map((t, i) => (
            <div key={t.year} className="relative animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-cream-50 bg-clay-500" />
              <p className="font-serif text-sm text-clay-600">{t.year}</p>
              <h3 className="mt-1 font-serif text-xl text-ink-900">{t.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 p-10 text-center sm:p-16">
          <h2 className="font-serif text-3xl text-cream-50 sm:text-4xl text-balance">
            Visit us in Kigali
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-cream-200">
            KG 599 Street, Kigali, Rwanda. Open Monday to Saturday, 9am to 6pm. Come see, touch,
            and take home a piece of African craft.
          </p>
          <Link to="/contact" className="mt-6 inline-block">
            <Button size="lg" className="bg-cream-50 text-ink-900 hover:bg-cream-100">
              Get directions
              <ArrowRight className="h-4.5 w-4.5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
