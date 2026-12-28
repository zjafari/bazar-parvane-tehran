import { isSlugTaken, isValidSlug, suggestAltSlug } from "@/lib/slugs";
import type { OrderAddress } from "@/lib/types";

export const MESSAGES = {
  required: "این فیلد الزامی است",
  invalidMobile: "شماره‌ی همراه معتبر نیست",
  invalidCode: "کد تأیید باید ۵ رقم باشد",
  invalidPostalCode: "کد پستی باید ۱۰ رقم باشد",
  invalidNationalId: "کد ملی باید ۱۰ رقم باشد",
  invalidBoothNameChars: "نام غرفه نباید نقطه، ویرگول، پرانتز، خط تیره یا ایموجی داشته باشد",
  invalidBoothNameLength: "نام غرفه باید بین ۳ تا ۳۰ کاراکتر باشد",
  invalidSlug: "آدرس اینترنتی باید ۳ تا ۳۰ نویسه‌ی لاتین کوچک، رقم یا خط تیره باشد",
  duplicateSlug: "این آدرس قبلاً ثبت شده است",
  nationalCardRequired: "بارگذاری کارت ملی الزامی است",
  selfieRequired: "بارگذاری سلفی الزامی است",
  invalidPrice: "قیمت باید عددی بزرگ‌تر از صفر باشد",
} as const;

const LATIN_DIGITS = "0123456789";
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => LATIN_DIGITS[PERSIAN_DIGITS.indexOf(d)])
    .replace(/[٠-٩]/g, (d) => LATIN_DIGITS[ARABIC_DIGITS.indexOf(d)]);
}

export function isValidMobile(value: string): boolean {
  return /^09\d{9}$/.test(normalizeDigits(value.trim()));
}

export function isValidCode(value: string): boolean {
  return /^\d{5}$/.test(normalizeDigits(value.trim()));
}

export function isValidPostalCode(value: string): boolean {
  return /^\d{10}$/.test(normalizeDigits(value.trim()));
}

export function isValidNationalId(value: string): boolean {
  return /^\d{10}$/.test(normalizeDigits(value.trim()));
}

const BANNED_BOOTH_NAME = /[.,،()\-]|\p{Extended_Pictographic}/u;

export function validateBoothName(name: string): string | null {
  const trimmed = name.trim();
  if (trimmed.length === 0) return MESSAGES.required;
  if (BANNED_BOOTH_NAME.test(trimmed)) return MESSAGES.invalidBoothNameChars;
  if (trimmed.length < 3 || trimmed.length > 30) return MESSAGES.invalidBoothNameLength;
  return null;
}

export type BoothFormValues = {
  name: string;
  slug: string;
  province: string;
  city: string;
  postalAddress: string;
  postalCode: string;
};

export type BoothFormErrors = Partial<Record<keyof BoothFormValues, string>>;

export function validateSlugField(
  slug: string,
  existingSlugs: string[],
): { error: string | null; suggestion?: string } {
  const trimmed = slug.trim();
  if (!trimmed) return { error: MESSAGES.required };
  if (!isValidSlug(trimmed)) return { error: MESSAGES.invalidSlug };
  if (isSlugTaken(trimmed, existingSlugs)) {
    return { error: MESSAGES.duplicateSlug, suggestion: suggestAltSlug(trimmed, existingSlugs) };
  }
  return { error: null };
}

export function validateBoothForm(
  values: BoothFormValues,
  existingSlugs: string[],
): BoothFormErrors {
  const errors: BoothFormErrors = {};
  const nameError = validateBoothName(values.name);
  if (nameError) errors.name = nameError;
  const slugResult = validateSlugField(values.slug, existingSlugs);
  if (slugResult.error) errors.slug = slugResult.error;
  if (!values.province.trim()) errors.province = MESSAGES.required;
  if (!values.city.trim()) errors.city = MESSAGES.required;
  if (!values.postalAddress.trim()) errors.postalAddress = MESSAGES.required;
  if (!isValidPostalCode(values.postalCode)) errors.postalCode = MESSAGES.invalidPostalCode;
  return errors;
}

export type AddressErrors = Partial<Record<keyof OrderAddress, string>>;

export function validateAddressForm(values: OrderAddress): AddressErrors {
  const errors: AddressErrors = {};
  if (!values.receiver.trim()) errors.receiver = MESSAGES.required;
  if (!values.phone.trim()) errors.phone = MESSAGES.required;
  else if (!isValidMobile(values.phone)) errors.phone = MESSAGES.invalidMobile;
  if (!values.province.trim()) errors.province = MESSAGES.required;
  if (!values.city.trim()) errors.city = MESSAGES.required;
  if (!values.address.trim()) errors.address = MESSAGES.required;
  if (!values.postalCode.trim()) errors.postalCode = MESSAGES.required;
  else if (!isValidPostalCode(values.postalCode)) errors.postalCode = MESSAGES.invalidPostalCode;
  return errors;
}

export type VerifyFormValues = {
  nationalId: string;
  nationalCardName: string;
  selfieName: string;
};

export type VerifyFormErrors = Partial<Record<keyof VerifyFormValues, string>>;

export function validateVerifyForm(values: VerifyFormValues): VerifyFormErrors {
  const errors: VerifyFormErrors = {};
  if (!values.nationalId.trim()) errors.nationalId = MESSAGES.required;
  else if (!isValidNationalId(values.nationalId)) errors.nationalId = MESSAGES.invalidNationalId;
  if (!values.nationalCardName) errors.nationalCardName = MESSAGES.nationalCardRequired;
  if (!values.selfieName) errors.selfieName = MESSAGES.selfieRequired;
  return errors;
}

export type ProductFormValues = {
  title: string;
  categoryId: string;
  subcategoryId: string;
  price: string;
  description: string;
};

export type ProductFormErrors = Partial<Record<keyof ProductFormValues, string>>;

export function parsePrice(value: string): number {
  const normalized = normalizeDigits(value).replace(/[,٬\s]/g, "");
  if (!/^\d+$/.test(normalized)) return NaN;
  return Number(normalized);
}

export function validateProductForm(
  values: ProductFormValues,
  hasSubcategories: boolean,
): ProductFormErrors {
  const errors: ProductFormErrors = {};
  if (!values.title.trim()) errors.title = MESSAGES.required;
  if (!values.categoryId) errors.categoryId = MESSAGES.required;
  if (hasSubcategories && !values.subcategoryId) errors.subcategoryId = MESSAGES.required;
  const price = parsePrice(values.price);
  if (!Number.isFinite(price) || price <= 0) errors.price = MESSAGES.invalidPrice;
  if (!values.description.trim()) errors.description = MESSAGES.required;
  return errors;
}
