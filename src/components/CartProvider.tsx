"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";
import { COUPONS, Product, PRODUCTS } from "@/lib/products";

export interface CartItem {
  productId: string;
  quantity: number;
}

interface PersistedCart {
  items: CartItem[];
  couponCode: string | null;
}

const STORAGE_KEY = "repforge_cart_v1";

const DEFAULT_CART: PersistedCart = {
  items: [],
  couponCode: null,
};

let cachedRaw: string | null = null;
let cachedSnapshot: PersistedCart = DEFAULT_CART;
const listeners = new Set<() => void>();

function readStore(): PersistedCart {
  if (typeof window === "undefined") return DEFAULT_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CART;
    if (raw === cachedRaw) return cachedSnapshot;
    const parsed = JSON.parse(raw) as Partial<PersistedCart>;
    cachedRaw = raw;
    cachedSnapshot = {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      couponCode: typeof parsed.couponCode === "string" ? parsed.couponCode : null,
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_CART;
  }
}

function writeStore(next: PersistedCart) {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedSnapshot = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

interface CartContextValue {
  items: { product: Product; quantity: number }[];
  itemCount: number;
  subtotal: number;
  discount: number;
  couponCode: string | null;
  totalBeforeTax: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, openCart?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const store = useSyncExternalStore(subscribe, readStore, () => DEFAULT_CART);

  const items = store.items
    .map((entry) => {
      const product = PRODUCTS.find(
        (p) => p.id === entry.productId && !p.externalCheckoutUrl
      );
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter((entry): entry is { product: Product; quantity: number } => entry !== null);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const couponInfo = store.couponCode ? COUPONS[store.couponCode] : undefined;
  const discount = couponInfo
    ? Number(((subtotal * couponInfo.discountPercent) / 100).toFixed(2))
    : 0;
  const totalBeforeTax = Math.max(0, Number((subtotal - discount).toFixed(2)));

  function addItem(productId: string, openCart = true) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product?.externalCheckoutUrl) {
      if (typeof window !== "undefined") {
        window.location.assign(product.externalCheckoutUrl);
      }
      return;
    }
    const current = readStore();
    const existing = current.items.find((i) => i.productId === productId);
    const nextItems = existing
      ? current.items.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
        )
      : [...current.items, { productId, quantity: 1 }];
    writeStore({ ...current, items: nextItems });
    if (openCart) setIsDrawerOpen(true);
  }

  function updateQuantity(productId: string, quantity: number) {
    const current = readStore();
    const nextItems =
      quantity <= 0
        ? current.items.filter((i) => i.productId !== productId)
        : current.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          );
    writeStore({ ...current, items: nextItems });
  }

  function removeItem(productId: string) {
    const current = readStore();
    writeStore({
      ...current,
      items: current.items.filter((i) => i.productId !== productId),
    });
  }

  function clearCart() {
    writeStore({ items: [], couponCode: null });
  }

  function applyCoupon(code: string) {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Enter a coupon code." };
    }
    const found = COUPONS[normalized];
    if (!found) {
      return {
        ok: false,
        message: "Invalid code. Try REPFORGE10 or STRENGTH15.",
      };
    }
    const current = readStore();
    writeStore({ ...current, couponCode: normalized });
    return { ok: true, message: `Applied ${normalized} (${found.label}).` };
  }

  function removeCoupon() {
    const current = readStore();
    writeStore({ ...current, couponCode: null });
  }

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        couponCode: store.couponCode,
        totalBeforeTax,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
