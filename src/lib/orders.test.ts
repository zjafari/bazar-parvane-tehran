import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { confirmOrder, createOrder, generateOrderCode } from "@/lib/orders";
import type { OrderAddress } from "@/lib/types";

const address: OrderAddress = {
  receiver: "مریم",
  phone: "09123456789",
  province: "تهران",
  city: "تهران",
  address: "خیابان ولیعصر، پلاک ۱۲",
  postalCode: "1234567890",
};

describe("سفارش", () => {
  it("کد سفارش BP- و ۶ رقم است", () => {
    expect(generateOrderCode(() => 0.123456)).toBe("BP-123456");
    expect(generateOrderCode(() => 0)).toBe("BP-000000");
    expect(generateOrderCode(() => 0.9999999)).toBe("BP-999999");
    expect(generateOrderCode()).toMatch(/^BP-\d{6}$/);
  });

  it("سفارش تازه با وضعیت در انتظار تأیید و جمع کل درست ساخته می‌شود", () => {
    const now = new Date("2026-12-28T10:00:00.000Z");
    const order = createOrder({
      items: [
        { productId: "p1", qty: 2 },
        { productId: "p2", qty: 1 },
      ],
      products,
      address,
      now,
      random: () => 0.482913,
    });

    expect(order.code).toBe("BP-482913");
    expect(order.status).toBe("pending");
    expect(order.createdAt).toBe("2026-12-28T10:00:00.000Z");
    expect(order.total).toBe(products[0].price * 2 + products[1].price);
    expect(order.address).toEqual(address);
  });

  it("تأیید دریافت فقط وضعیت همان سفارش را تأییدشده می‌کند", () => {
    const first = createOrder({
      items: [{ productId: "p1", qty: 1 }],
      products,
      address,
      random: () => 0.1,
    });
    const second = createOrder({
      items: [{ productId: "p2", qty: 1 }],
      products,
      address,
      random: () => 0.2,
    });

    const updated = confirmOrder([first, second], first.code);
    expect(updated[0].status).toBe("confirmed");
    expect(updated[1].status).toBe("pending");
    expect(first.status).toBe("pending");
  });
});
