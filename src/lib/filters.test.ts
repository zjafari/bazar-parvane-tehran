import { describe, expect, it } from "vitest";
import { booths } from "@/data/booths";
import { products } from "@/data/products";
import { EMPTY_FILTERS, filterProducts, filtersToQuery } from "@/lib/filters";

describe("فیلتر محصولات", () => {
  it("همه‌ی ۲۸ محصول بدون فیلتر برمی‌گردند و جدیدترین اول است", () => {
    const result = filterProducts(products, booths, EMPTY_FILTERS);
    expect(result).toHaveLength(28);
    expect(result[0].createdAt >= result[1].createdAt).toBe(true);
  });

  it("فیلتر دسته و زیردسته و استان کار می‌کند", () => {
    const byCategory = filterProducts(products, booths, {
      ...EMPTY_FILTERS,
      category: "homemade-food",
    });
    expect(byCategory).toHaveLength(4);

    const bySub = filterProducts(products, booths, {
      ...EMPTY_FILTERS,
      category: "homemade-food",
      subcategory: "torshi",
    });
    expect(bySub.map((p) => p.id)).toEqual(["p1"]);

    const byProvince = filterProducts(products, booths, {
      ...EMPTY_FILTERS,
      province: "فارس",
    });
    expect(byProvince.every((p) => p.boothSlug === "giah-organic")).toBe(true);
  });

  it("جستجو در نام محصول و نام غرفه و محدوده‌ی قیمت کار می‌کند", () => {
    expect(
      filterProducts(products, booths, { ...EMPTY_FILTERS, q: "گلدان" }).map((p) => p.id),
    ).toEqual(["p5"]);
    expect(
      filterProducts(products, booths, { ...EMPTY_FILTERS, q: "نان‌پز" }).every(
        (p) => p.boothSlug === "nane-paz",
      ),
    ).toBe(true);

    const ranged = filterProducts(products, booths, {
      ...EMPTY_FILTERS,
      minPrice: "100000",
      maxPrice: "150000",
      sort: "cheapest",
    });
    expect(ranged.length).toBeGreaterThan(0);
    expect(ranged.every((p) => p.price >= 100000 && p.price <= 150000)).toBe(true);
    expect(ranged[0].price).toBeLessThanOrEqual(ranged[ranged.length - 1].price);
  });

  it("مرتب‌سازی گران‌ترین و ساخت آدرس درست است", () => {
    const sorted = filterProducts(products, booths, {
      ...EMPTY_FILTERS,
      sort: "most-expensive",
    });
    expect(sorted[0].price).toBeGreaterThanOrEqual(sorted[sorted.length - 1].price);

    expect(filtersToQuery({ ...EMPTY_FILTERS, q: "کیک", category: "homemade-food" })).toBe(
      "/products?q=%DA%A9%DB%8C%DA%A9&category=homemade-food",
    );
    expect(filtersToQuery(EMPTY_FILTERS)).toBe("/products");
  });
});
