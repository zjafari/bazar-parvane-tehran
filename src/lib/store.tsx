"use client";
/* eslint-disable react-hooks/set-state-in-effect -- بارگذاری اولیه‌ی وضعیت از localStorage فقط در اثر (effect) ممکن است */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { booths as seedBooths } from "@/data/booths";
import { products as seedProducts } from "@/data/products";
import { addItem, removeItem, setQty } from "@/lib/cart";
import { confirmOrder as confirmOrderInList, createOrder } from "@/lib/orders";
import type { Booth, CartItem, Order, OrderAddress, Product, Session } from "@/lib/types";

const KEYS = {
  session: "bp:session",
  cart: "bp:cart",
  products: "bp:products",
  orders: "bp:orders",
  boothPrefix: "bp:booth:",
} as const;

function readJSON<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // حافظه‌ی مرورگر در دسترس نیست؛ وضعیت در همان نشست در حافظه می‌ماند.
  }
}

function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // نادیده گرفته می‌شود.
  }
}

type AppContextValue = {
  hydrated: boolean;
  session: Session | null;
  cart: CartItem[];
  booth: Booth | null;
  products: Product[];
  orders: Order[];
  allBooths: Booth[];
  login: (phone: string) => void;
  logout: () => void;
  addToCart: (productId: string) => { limitReached: boolean };
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  saveBooth: (booth: Booth) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  placeOrder: (address: OrderAddress) => Order | null;
  confirmOrder: (code: string) => void;
  getBooth: (slug: string) => Booth | undefined;
  getProduct: (id: string) => Product | undefined;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [cart, setCartState] = useState<CartItem[]>([]);
  const cartRef = useRef<CartItem[]>([]);
  const [booth, setBooth] = useState<Booth | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const storedSession = readJSON<Session>(KEYS.session);
    const storedCart = readJSON<CartItem[]>(KEYS.cart) ?? [];
    const storedProducts = readJSON<Product[]>(KEYS.products);
    const storedOrders = readJSON<Order[]>(KEYS.orders) ?? [];
    const storedBooth = storedSession
      ? readJSON<Booth>(`${KEYS.boothPrefix}${storedSession.phone}`)
      : null;

    const loadedCart = Array.isArray(storedCart) ? storedCart : [];
    cartRef.current = loadedCart;
    setCartState(loadedCart);
    setSession(storedSession);
    setProducts(Array.isArray(storedProducts) ? storedProducts : seedProducts);
    setOrders(Array.isArray(storedOrders) ? storedOrders : []);
    setBooth(storedBooth);
    setHydrated(true);
  }, []);

  const login = useCallback((phone: string) => {
    const nextSession: Session = { phone };
    setSession(nextSession);
    writeJSON(KEYS.session, nextSession);
    const existingBooth = readJSON<Booth>(`${KEYS.boothPrefix}${phone}`);
    setBooth(existingBooth);
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    setBooth(null);
    removeKey(KEYS.session);
  }, []);

  const commitCart = useCallback((next: CartItem[]) => {
    cartRef.current = next;
    setCartState(next);
    writeJSON(KEYS.cart, next);
  }, []);

  const addToCart = useCallback(
    (productId: string) => {
      const result = addItem(cartRef.current, productId);
      if (!result.limitReached) commitCart(result.items);
      return { limitReached: result.limitReached };
    },
    [commitCart],
  );

  const updateQty = useCallback(
    (productId: string, qty: number) => {
      commitCart(setQty(cartRef.current, productId, qty));
    },
    [commitCart],
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      commitCart(removeItem(cartRef.current, productId));
    },
    [commitCart],
  );

  const clearCart = useCallback(() => {
    commitCart([]);
  }, [commitCart]);

  const saveBooth = useCallback(
    (nextBooth: Booth) => {
      if (!session) return;
      writeJSON(`${KEYS.boothPrefix}${session.phone}`, nextBooth);
      setBooth(nextBooth);
    },
    [session],
  );

  const addProduct = useCallback(
    (product: Product) => {
      const next = [product, ...products];
      setProducts(next);
      writeJSON(KEYS.products, next);
    },
    [products],
  );

  const updateProduct = useCallback(
    (product: Product) => {
      const next = products.map((p) => (p.id === product.id ? product : p));
      setProducts(next);
      writeJSON(KEYS.products, next);
    },
    [products],
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      const next = products.filter((p) => p.id !== productId);
      setProducts(next);
      writeJSON(KEYS.products, next);
      const currentCart = cartRef.current;
      const nextCart = removeItem(currentCart, productId);
      if (nextCart.length !== currentCart.length) {
        commitCart(nextCart);
      }
    },
    [products, commitCart],
  );

  const placeOrder = useCallback(
    (address: OrderAddress) => {
      const currentCart = cartRef.current;
      if (currentCart.length === 0) return null;
      const order = createOrder({ items: currentCart, products, address });
      const nextOrders = [order, ...orders];
      setOrders(nextOrders);
      writeJSON(KEYS.orders, nextOrders);
      commitCart([]);
      return order;
    },
    [products, orders, commitCart],
  );

  const confirmOrder = useCallback(
    (code: string) => {
      const next = confirmOrderInList(orders, code);
      setOrders(next);
      writeJSON(KEYS.orders, next);
    },
    [orders],
  );

  const allBooths = useMemo(() => {
    if (booth && !seedBooths.some((b) => b.slug === booth.slug)) {
      return [booth, ...seedBooths];
    }
    if (booth) {
      return seedBooths.map((b) => (b.slug === booth.slug ? booth : b));
    }
    return seedBooths;
  }, [booth]);

  const getBooth = useCallback(
    (slug: string) => allBooths.find((b) => b.slug === slug),
    [allBooths],
  );

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      hydrated,
      session,
      cart,
      booth,
      products,
      orders,
      allBooths,
      login,
      logout,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      saveBooth,
      addProduct,
      updateProduct,
      deleteProduct,
      placeOrder,
      confirmOrder,
      getBooth,
      getProduct,
    }),
    [
      hydrated,
      session,
      cart,
      booth,
      products,
      orders,
      allBooths,
      login,
      logout,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      saveBooth,
      addProduct,
      updateProduct,
      deleteProduct,
      placeOrder,
      confirmOrder,
      getBooth,
      getProduct,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp باید داخل AppProvider استفاده شود.");
  }
  return context;
}
