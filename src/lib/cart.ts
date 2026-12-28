import type { CartItem, Product } from "@/lib/types";

export const MAX_QTY = 10;

export function addItem(
  items: CartItem[],
  productId: string,
): { items: CartItem[]; limitReached: boolean } {
  const existing = items.find((item) => item.productId === productId);
  if (!existing) {
    return { items: [...items, { productId, qty: 1 }], limitReached: false };
  }
  if (existing.qty >= MAX_QTY) {
    return { items, limitReached: true };
  }
  return {
    items: items.map((item) =>
      item.productId === productId ? { ...item, qty: item.qty + 1 } : item,
    ),
    limitReached: false,
  };
}

export function setQty(items: CartItem[], productId: string, qty: number): CartItem[] {
  const clamped = Math.min(MAX_QTY, Math.max(1, Math.floor(qty)));
  return items.map((item) =>
    item.productId === productId ? { ...item, qty: clamped } : item,
  );
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function cartTotal(items: CartItem[], products: Product[]): number {
  return items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}
