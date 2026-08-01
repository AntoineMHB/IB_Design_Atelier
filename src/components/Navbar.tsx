import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '@/store/store';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { cartCount, favCount } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled ? 'glass border-b border-cream-200/70 py-3' : 'py-5',
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-baseline gap-1.5">
            <span className="font-serif text-2xl font-semibold tracking-tight text-ink-900">IB</span>
            <span className="font-serif text-2xl font-light tracking-tight text-clay-600">Design</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-px bg-clay-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Link
              to="/favorites"
              className="relative rounded-full p-2.5 text-ink-700 transition-colors hover:bg-cream-100"
              aria-label="Favorites"
            >
              <Heart className="h-5 w-5" />
              {favCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-clay-500 px-1 text-[10px] font-semibold text-cream-50">
                  {favCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="relative rounded-full p-2.5 text-ink-700 transition-colors hover:bg-cream-100"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-ink-900 px-1 text-[10px] font-semibold text-cream-50">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-full p-2.5 text-ink-700 transition-colors hover:bg-cream-100 md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div className="absolute inset-0 bg-cream-50/95 backdrop-blur-sm animate-fade-in" />
          <div className="relative flex h-full flex-col items-center justify-center gap-2 pt-16">
            {links.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'font-serif text-3xl transition-colors',
                    isActive ? 'text-ink-900' : 'text-ink-400',
                  )
                }
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="animate-fade-up inline-block">{l.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
