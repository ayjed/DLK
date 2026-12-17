"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/types";

export type CartItem = {
  slug: string;
  name: string;
  quantity: number;
  priceNgn?: number;
};

const CART_STORAGE_KEY = "dlk_cart_items";
const CART_EVENT = "dlk-cart-change";
const EMPTY_ITEMS: CartItem[] = [];
let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_ITEMS;

function subscribeCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedParsed = Array.isArray(parsed) ? (parsed as CartItem[]) : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function writeCart(items: CartItem[]) {
  try {
    const raw = JSON.stringify(items);
    cachedRaw = raw;
    cachedParsed = items;
    window.localStorage.setItem(CART_STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage errors
  }
}

type CartContextValue = {
  items: CartItem[];
  totalCount: number;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue>({
  items: EMPTY_ITEMS,
  totalCount: 0,
  addItem: () => {},
  updateQuantity: () => {},
  removeItem: () => {},
  clearCart: () => {},
});

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const addItem = useCallback((product: Product, quantity = 1) => {
    const current = getCartSnapshot();
    const existing = current.find((i) => i.slug === product.slug);
    if (existing) {
      writeCart(
        current.map((i) =>
          i.slug === product.slug
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      );
    } else {
      writeCart([
        ...current,
        {
          slug: product.slug,
          name: product.name,
          quantity,
          priceNgn: product.priceNgn,
        },
      ]);
    }
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    const current = getCartSnapshot();
    if (quantity <= 0) {
      writeCart(current.filter((i) => i.slug !== slug));
    } else {
      writeCart(
        current.map((i) => (i.slug === slug ? { ...i, quantity } : i))
      );
    }
  }, []);

  const removeItem = useCallback((slug: string) => {
    const current = getCartSnapshot();
    writeCart(current.filter((i) => i.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    writeCart(EMPTY_ITEMS);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
