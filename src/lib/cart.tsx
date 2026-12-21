import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PRODUCTS, getProduct, type Product } from '../data/products';

const STORAGE_KEY = 'riefter-bag-v1';
const MAX_QTY = 9;

export interface StoredCartItem {
  productId: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface CartContextValue {
  lines: CartLine[];
  count: number;
  oneTimeTotal: number;
  monthlyTotal: number;
  isOpen: boolean;
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_QTY, Math.max(1, Math.round(value)));
}

function readStoredCart(): StoredCartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (entry): entry is StoredCartItem =>
          typeof entry === 'object' &&
          entry !== null &&
          typeof (entry as StoredCartItem).productId === 'string' &&
          typeof (entry as StoredCartItem).quantity === 'number' &&
          Boolean(getProduct((entry as StoredCartItem).productId)),
      )
      .map((entry) => ({
        productId: entry.productId,
        quantity: clampQuantity(entry.quantity),
      }));
  } catch {
    return [];
  }
}

export function useCartState(hydrate = true): CartContextValue {
  // Prerendered pages must render the same empty bag on the server and during
  // hydration, then load the visitor's stored bag in an effect. Pages that are
  // mounted client-side only (the checkout shell, local dev) can read storage
  // immediately without a flash of empty content.
  const [stored, setStored] = useState<StoredCartItem[]>(() => (hydrate ? [] : readStoredCart()));
  const [ready, setReady] = useState(!hydrate);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!hydrate) return;
    setStored(readStoredCart());
    setReady(true);
  }, [hydrate]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Storage can be unavailable in private mode. The bag still works for this visit.
    }
  }, [ready, stored]);

  const lines = useMemo<CartLine[]>(
    () =>
      stored
        .map((item) => {
          const product = getProduct(item.productId);
          return product ? { product, quantity: item.quantity } : null;
        })
        .filter((line): line is CartLine => line !== null),
    [stored],
  );

  const value = useMemo<CartContextValue>(() => {
    const oneTimeTotal = lines.reduce(
      (total, line) => total + (line.product.priceSuffix === '/mo' ? 0 : line.product.price * line.quantity),
      0,
    );
    const monthlyTotal = lines.reduce(
      (total, line) => total + (line.product.priceSuffix === '/mo' ? line.product.price * line.quantity : 0),
      0,
    );

    return {
      lines,
      count: lines.reduce((total, line) => total + line.quantity, 0),
      oneTimeTotal,
      monthlyTotal,
      isOpen,
      addItem: (productId, quantity = 1) => {
        if (!PRODUCTS.some((product) => product.id === productId)) return;
        setStored((current) => {
          const existing = current.find((item) => item.productId === productId);
          if (existing) {
            return current.map((item) =>
              item.productId === productId
                ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
                : item,
            );
          }
          return [...current, { productId, quantity: clampQuantity(quantity) }];
        });
        setIsOpen(true);
      },
      removeItem: (productId) => {
        setStored((current) => current.filter((item) => item.productId !== productId));
      },
      setQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          setStored((current) => current.filter((item) => item.productId !== productId));
          return;
        }
        setStored((current) =>
          current.map((item) =>
            item.productId === productId ? { ...item, quantity: clampQuantity(quantity) } : item,
          ),
        );
      },
      clearCart: () => setStored([]),
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    };
  }, [lines, isOpen]);

  return value;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}

export function CartProvider({ children, value }: { children: ReactNode; value: CartContextValue }) {
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
