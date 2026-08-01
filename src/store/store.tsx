import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { products, type Product } from '@/data/products';

export type CartLine = { id: string; qty: number };
export type FavLine = { id: string };

type StoreState = {
  cart: CartLine[];
  favorites: string[];
  cartCount: number;
  cartTotal: number;
  favCount: number;
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  cartProducts: { product: Product; qty: number }[];
  favProducts: Product[];
};

const StoreContext = createContext<StoreState | null>(null);

const CART_KEY = 'ibd-cart';
const FAV_KEY = 'ibd-favs';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => read<CartLine[]>(CART_KEY, []));
  const [favorites, setFavorites] = useState<string[]>(() => read<string[]>(FAV_KEY, []));

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (id: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) {
        return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l));
      }
      return [...prev, { id, qty }];
    });
  };

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((l) => l.id !== id));

  const setQty = (id: string, qty: number) => {
    if (qty <= 0) return removeFromCart(id);
    setCart((prev) => prev.map((l) => (l.id === id ? { ...l, qty } : l)));
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const isFavorite = (id: string) => favorites.includes(id);

  const cartProducts = cart
    .map((line) => {
      const product = products.find((p) => p.id === line.id);
      return product ? { product, qty: line.qty } : null;
    })
    .filter((x): x is { product: Product; qty: number } => x !== null);

  const favProducts = favorites
    .map((id) => products.find((p) => p.id === id))
    .filter((x): x is Product => x !== undefined);

  const cartCount = cart.reduce((sum, l) => sum + l.qty, 0);
  const cartTotal = cartProducts.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const favCount = favorites.length;

  const value = useMemo(
    () => ({
      cart,
      favorites,
      cartCount,
      cartTotal,
      favCount,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      toggleFavorite,
      isFavorite,
      cartProducts,
      favProducts,
    }),
    [cart, favorites, cartCount, cartTotal, favCount, cartProducts, favProducts],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
