import { describe, expect, it } from "vitest";
import {
  isValidCode,
  isValidMobile,
  isValidNationalId,
  isValidPostalCode,
  MESSAGES,
  normalizeDigits,
  parsePrice,
  validateAddressForm,
  validateBoothForm,
  validateBoothName,
  validateProductForm,
  validateSlugField,
  validateVerifyForm,
} from "@/lib/validation";

const validBoothValues = {
  name: "نان خانگی",
  slug: "nan-khaneghi",
  province: "تهران",
  city: "تهران",
  postalAddress: "خیابان ولیعصر، پلاک ۱۲",
  postalCode: "1234567890",
};

describe("اعتبارسنجی ورود", () => {
  it("شماره‌ی همراه با الگوی 09xxxxxxxxx معتبر است", () => {
    expect(isValidMobile("09123456789")).toBe(true);
    expect(isValidMobile("۰۹۱۲۳۴۵۶۷۸۹")).toBe(true);
  });

  it("شماره‌ی کوتاه یا بدون پیش‌شماره‌ی ۰۹ رد می‌شود", () => {
    expect(isValidMobile("9123456789")).toBe(false);
    expect(isValidMobile("0912345678")).toBe(false);
    expect(isValidMobile("08123456789")).toBe(false);
  });

  it("کد تأیید دقیقاً ۵ رقم است", () => {
    expect(isValidCode("12345")).toBe(true);
    expect(isValidCode("۱۲۳۴۵")).toBe(true);
    expect(isValidCode("1234")).toBe(false);
    expect(isValidCode("123456")).toBe(false);
    expect(isValidCode("12a45")).toBe(false);
  });

  it("ارقام فارسی و عربی به لاتین تبدیل می‌شوند", () => {
    expect(normalizeDigits("۰۹۱۲۳۴۵۶۷۸۹")).toBe("09123456789");
    expect(normalizeDigits("٠١٢٣")).toBe("0123");
  });
});

describe("اعتبارسنجی نام غرفه", () => {
  it("نام درست پذیرفته می‌شود", () => {
    expect(validateBoothName("نان خانگی")).toBeNull();
    expect(validateBoothName("نان تازه‌ی محلی")).toBeNull();
  });

  it("نقطه، ویرگول، پرانتز، خط تیره و ایموجی رد می‌شوند", () => {
    for (const name of ["نان.خانگی", "نان، خانگی", "نان, خانگی", "نان(خانگی)", "نان-خانگی", "نان😊"]) {
      expect(validateBoothName(name), name).toBe(MESSAGES.invalidBoothNameChars);
    }
  });

  it("طول نام بین ۳ تا ۳۰ کاراکتر است", () => {
    expect(validateBoothName("آب")).toBe(MESSAGES.invalidBoothNameLength);
    expect(validateBoothName("ا".repeat(31))).toBe(MESSAGES.invalidBoothNameLength);
    expect(validateBoothName("ا".repeat(30))).toBeNull();
    expect(validateBoothName("")).toBe(MESSAGES.required);
  });
});

describe("اعتبارسنجی نامک غرفه", () => {
  it("نامک تکراری خطا و پیشنهاد جایگزین می‌دهد", () => {
    expect(validateSlugField("parvaneh-sweets", ["parvaneh-sweets"])).toEqual({
      error: MESSAGES.duplicateSlug,
      suggestion: "parvaneh-sweets-2",
    });
  });

  it("نامک با حروف بزرگ یا کوتاه نامعتبر است", () => {
    expect(validateSlugField("Parvaneh", []).error).toBe(MESSAGES.invalidSlug);
    expect(validateSlugField("ab", []).error).toBe(MESSAGES.invalidSlug);
    expect(validateSlugField("nan-khaneghi", []).error).toBeNull();
  });
});

describe("اعتبارسنجی فرم غرفه", () => {
  it("فرم کامل خطا ندارد", () => {
    expect(validateBoothForm(validBoothValues, ["parvaneh-sweets"])).toEqual({});
  });

  it("کد پستی باید ۱۰ رقم باشد", () => {
    const errors = validateBoothForm({ ...validBoothValues, postalCode: "12345" }, []);
    expect(errors.postalCode).toBe(MESSAGES.invalidPostalCode);
  });

  it("نامک تکراری در فرم غرفه خطا می‌دهد", () => {
    const errors = validateBoothForm({ ...validBoothValues, slug: "parvaneh-sweets" }, [
      "parvaneh-sweets",
    ]);
    expect(errors.slug).toBe(MESSAGES.duplicateSlug);
  });

  it("فیلدهای خالی الزامی خطا می‌دهند", () => {
    const errors = validateBoothForm(
      { name: "", slug: "", province: "", city: "", postalAddress: "", postalCode: "" },
      [],
    );
    expect(errors.name).toBe(MESSAGES.required);
    expect(errors.slug).toBe(MESSAGES.required);
    expect(errors.province).toBe(MESSAGES.required);
    expect(errors.city).toBe(MESSAGES.required);
    expect(errors.postalAddress).toBe(MESSAGES.required);
    expect(errors.postalCode).toBe(MESSAGES.invalidPostalCode);
  });
});

describe("اعتبارسنجی آدرس دریافت", () => {
  const validAddress = {
    receiver: "مریم",
    phone: "09123456789",
    province: "تهران",
    city: "تهران",
    address: "خیابان ولیعصر، پلاک ۱۲",
    postalCode: "1234567890",
  };

  it("آدرس کامل خطا ندارد", () => {
    expect(validateAddressForm(validAddress)).toEqual({});
  });

  it("موبایل نامعتبر خطای شماره‌ی همراه می‌دهد", () => {
    expect(validateAddressForm({ ...validAddress, phone: "0912" }).phone).toBe(
      MESSAGES.invalidMobile,
    );
  });

  it("کد پستی ۹ رقمی خطای کد پستی می‌دهد", () => {
    expect(validateAddressForm({ ...validAddress, postalCode: "123456789" }).postalCode).toBe(
      MESSAGES.invalidPostalCode,
    );
  });

  it("فیلدهای خالی خطای الزامی می‌دهند", () => {
    const errors = validateAddressForm({
      receiver: "",
      phone: "",
      province: "",
      city: "",
      address: "",
      postalCode: "",
    });
    expect(errors.receiver).toBe(MESSAGES.required);
    expect(errors.phone).toBe(MESSAGES.required);
    expect(errors.province).toBe(MESSAGES.required);
    expect(errors.city).toBe(MESSAGES.required);
    expect(errors.address).toBe(MESSAGES.required);
    expect(errors.postalCode).toBe(MESSAGES.required);
  });
});

describe("اعتبارسنجی احراز هویت", () => {
  it("کد ملی ۱۰ رقمی و دو فایل لازم است", () => {
    expect(isValidNationalId("1234567890")).toBe(true);
    expect(isValidNationalId("123456789")).toBe(false);

    const empty = validateVerifyForm({ nationalId: "", nationalCardName: "", selfieName: "" });
    expect(empty.nationalId).toBe(MESSAGES.required);
    expect(empty.nationalCardName).toBe(MESSAGES.nationalCardRequired);
    expect(empty.selfieName).toBe(MESSAGES.selfieRequired);

    expect(
      validateVerifyForm({ nationalId: "123", nationalCardName: "id.jpg", selfieName: "me.jpg" })
        .nationalId,
    ).toBe(MESSAGES.invalidNationalId);

    expect(
      validateVerifyForm({
        nationalId: "1234567890",
        nationalCardName: "id.jpg",
        selfieName: "me.jpg",
      }),
    ).toEqual({});
  });
});

describe("اعتبارسنجی محصول", () => {
  it("قیمت باید عددی بزرگ‌تر از صفر باشد", () => {
    const base = {
      title: "کیک خانگی",
      categoryId: "homemade-food",
      subcategoryId: "cake",
      price: "250000",
      description: "توضیح",
    };
    expect(validateProductForm(base, true)).toEqual({});
    expect(parsePrice("۲۵۰٬۰۰۰")).toBe(250000);
    for (const price of ["", "0", "-5", "abc"]) {
      expect(validateProductForm({ ...base, price }, true).price).toBe(MESSAGES.invalidPrice);
    }
  });

  it("زیردسته فقط وقتی دسته زیردسته دارد الزامی است", () => {
    const base = {
      title: "کرم گیاهی",
      categoryId: "cosmetics",
      subcategoryId: "",
      price: "120000",
      description: "توضیح",
    };
    expect(validateProductForm(base, false)).toEqual({});
    expect(validateProductForm({ ...base, categoryId: "homemade-food" }, true).subcategoryId).toBe(
      MESSAGES.required,
    );
  });
});

describe("کد پستی", () => {
  it("دقیقاً ۱۰ رقم است", () => {
    expect(isValidPostalCode("1234567890")).toBe(true);
    expect(isValidPostalCode("123456789")).toBe(false);
  });
});
