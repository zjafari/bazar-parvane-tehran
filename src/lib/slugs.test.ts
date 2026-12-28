import { describe, expect, it } from "vitest";
import { isSlugTaken, isValidSlug, suggestAltSlug, suggestSlug } from "@/lib/slugs";

describe("نامک غرفه", () => {
  it("از نام لاتین، نامک با حروف کوچک و خط تیره می‌سازد", () => {
    expect(suggestSlug("Parvaneh Sweets")).toBe("parvaneh-sweets");
    expect(suggestSlug("  Khane   Gol  ")).toBe("khane-gol");
  });

  it("برای نام بدون حرف لاتین، booth به همراه ۴ رقم پیشنهاد می‌دهد", () => {
    expect(suggestSlug("نان خانگی", () => 0.4821)).toBe("booth-4821");
    expect(suggestSlug("نان خانگی")).toMatch(/^booth-\d{4}$/);
  });

  it("نامک معتبر ۳ تا ۳۰ نویسه از a-z، 0-9 و خط تیره است", () => {
    expect(isValidSlug("parvaneh-sweets")).toBe(true);
    expect(isValidSlug("abc123")).toBe(true);
    expect(isValidSlug("ab")).toBe(false);
    expect(isValidSlug("a".repeat(31))).toBe(false);
    expect(isValidSlug("Parvaneh")).toBe(false);
    expect(isValidSlug("-abc")).toBe(false);
    expect(isValidSlug("abc-")).toBe(false);
    expect(isValidSlug("ab c")).toBe(false);
  });

  it("نامک تکراری تشخیص داده می‌شود و جایگزین پیشنهاد می‌شود", () => {
    expect(isSlugTaken("parvaneh-sweets", ["parvaneh-sweets"])).toBe(true);
    expect(isSlugTaken("nan-khaneghi", ["parvaneh-sweets"])).toBe(false);
    expect(suggestAltSlug("parvaneh-sweets", ["parvaneh-sweets"])).toBe("parvaneh-sweets-2");
    expect(suggestAltSlug("parvaneh-sweets", ["parvaneh-sweets", "parvaneh-sweets-2"])).toBe(
      "parvaneh-sweets-3",
    );
  });
});
