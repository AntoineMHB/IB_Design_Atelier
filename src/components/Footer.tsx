import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-cream-200 bg-cream-100">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-baseline gap-1.5">
              <span className="font-serif text-2xl font-semibold text-ink-900">IB</span>
              <span className="font-serif text-2xl font-light text-clay-600">Design</span>
            </Link>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-ink-500">
              African-made home decor and curated pieces. Transforming spaces into timeless
              experiences — from our concept store in Kigali to homes worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream-200 text-ink-600 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream-200 text-ink-600 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50"
                aria-label="Facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href="mailto:hello@ibdesign.rw"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream-200 text-ink-600 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50"
                aria-label="Email"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-400">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
              <li><Link to="/shop" className="transition-colors hover:text-clay-600">Shop all</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-clay-600">Our story</Link></li>
              <li><Link to="/favorites" className="transition-colors hover:text-clay-600">Favorites</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-clay-600">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-400">Visit us</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" />
                <span>KG 599 Street, Kigali, Rwanda</span>
              </li>
              <li>Mon–Sat, 9am–6pm</li>
              <li>hello@ibdesign.rw</li>
              <li>+250 788 000 000</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream-200 pt-8 text-xs text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} IB Design. African-made. Worldwide shipping.</p>
          <p className="flex items-center gap-1.5">
            Crafted with care in Kigali
          </p>
        </div>
      </div>
    </footer>
  );
}
