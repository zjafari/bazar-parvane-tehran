import { describe, expect, it } from "vitest";
import { addItem, cartCount, cartTotal, MAX_QTY, removeItem, setQty } from "@/lib/cart";
import { products } from "@/data/products";

describe("سبد خرید", () => {
  it("افزودن محصول تازه تعداد ۱ می‌سازد", () => {
    const result = addItem([], "p1");
    expect(result.items).toEqual([{ productId: "p1", qty: 1 }]);
    expect(result.limitReached).toBe(false);
  });

  it("افزودن دوباره‌ی همان محصول تعداد را یکی زیاد می‌کند", () => {
    const first = addItem([], "p1");
    const second = addItem(first.items, "p1");
    expect(second.items).toEqual([{ productId: "p1", qty: 2 }]);
    expect(second.limitReached).toBe(false);
  });

  it("تعداد هر قلم از ۱۰ بیشتر نمی‌شود و پیام سقف برمی‌گردد", () => {
    const full = [{ productId: "p1", qty: MAX_QTY }];
    const result = addItem(full, "p1");
    expect(result.items).toEqual([{ productId: "p1", qty: MAX_QTY }]);
    expect(result.limitReached).toBe(true);
  });

  it("setQty تعداد را بین ۱ و ۱۰ نگه می‌دارد", () => {
    const items = [{ productId: "p1", qty: 3 }];
    expect(setQty(items, "p1", 0)).toEqual([{ productId: "p1", qty: 1 }]);
    expect(setQty(items, "p1", 99)).toEqual([{ productId: "p1", qty: 10 }]);
    expect(setQty(items, "p1", 5)).toEqual([{ productId: "p1", qty: 5 }]);
  });

  it("حذف قلم و شمارش و جمع کل درست است", () => {
    const items = [
      { productId: "p1", qty: 2 },
      { productId: "p2", qty: 3 },
    ];
    expect(removeItem(items, "p1")).toEqual([{ productId: "p2", qty: 3 }]);
    expect(cartCount(items)).toBe(5);
    const total = cartTotal(items, products);
    expect(total).toBe(products[0].price * 2 + products[1].price * 3);
  });
});
