import { cartTotal } from "@/lib/cart";
import type { CartItem, Order, OrderAddress, Product } from "@/lib/types";

export function generateOrderCode(random: () => number = Math.random): string {
  const digits = Math.min(999999, Math.floor(random() * 1_000_000))
    .toString()
    .padStart(6, "0");
  return `BP-${digits}`;
}

export function createOrder(params: {
  items: CartItem[];
  products: Product[];
  address: OrderAddress;
  now?: Date;
  random?: () => number;
}): Order {
  const { items, products, address, now = new Date(), random = Math.random } = params;
  return {
    code: generateOrderCode(random),
    items: items.map((item) => ({ ...item })),
    total: cartTotal(items, products),
    address: { ...address },
    status: "pending",
    createdAt: now.toISOString(),
  };
}

export function confirmOrder(orders: Order[], code: string): Order[] {
  return orders.map((order) =>
    order.code === code ? { ...order, status: "confirmed" as const } : order,
  );
}
