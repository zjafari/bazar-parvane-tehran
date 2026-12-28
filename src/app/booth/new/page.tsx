"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import Input, { Select, Textarea } from "@/components/ui/Input";
import { booths as seedBooths } from "@/data/booths";
import { provinces } from "@/data/provinces";
import { suggestSlug } from "@/lib/slugs";
import { useApp } from "@/lib/store";
import {
  MESSAGES,
  normalizeDigits,
  validateBoothForm,
  validateSlugField,
} from "@/lib/validation";

const GUIDE = [
  "برای غرفه‌ت نامی انتخاب کن که کوتاه، به‌یادماندنی و متناسب با محصولاتی باشه که می‌خوای بفروشی.",
  "لطفا در نام غرفه‌ت از نقطه، ویرگول، پرانتز، خط تیره و ایموجی استفاده نکن.",
  "اگه محصولاتت ویژگی خاصی دارن، توی نام غرفه هم می‌شه بهشون اشاره کرد؛ مثلا محصولات خانگی، روستایی و ارگانیک یا محصولات منطقه خاصی از ایران.",
];

const TERMS = [
  "کارمزد فروش بین ۱ تا ۱۰ درصد است.",
  "تسویه پس از دریافت محصول توسط مشتری و تأیید آن انجام می‌شود؛ مشتری ۷ روز فرصت دارد محصول را تأیید کند.",
  "قوانین و مقررات را مطالعه کرده‌ام و می‌پذیرم.",
];

export default function BoothNewPage() {
  const router = useRouter();
  const { hydrated, session, booth } = useApp();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [postalAddress, setPostalAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [accepted, setAccepted] = useState([false, false, false]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!hydrated) return;
    if (!session) router.replace("/login?next=/booth/new");
    else if (booth) router.replace("/seller");
  }, [hydrated, session, booth, router]);

  const existingSlugs = useMemo(() => seedBooths.map((item) => item.slug), []);
  const values = { name, slug, province, city, postalAddress, postalCode };
  const errors = validateBoothForm(values, existingSlugs);
  const slugResult = validateSlugField(slug, existingSlugs);
  const allAccepted = accepted.every(Boolean);
  const hasErrors = Object.keys(errors).length > 0;
  const canContinue = hydrated && Boolean(session) && !booth && !hasErrors && allAccepted;

  const visibleError = (field: keyof typeof values): string | undefined => {
    const error = errors[field];
    if (!error) return undefined;
    if (touched[field]) return error;
    const value = values[field].trim();
    if (!value) return undefined;
    if (error === MESSAGES.required) return undefined;
    return error;
  };

  const markTouched = (field: keyof typeof values) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  if (!hydrated || !session || booth) {
    return (
      <p className="mx-auto w-full max-w-3xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-xl font-extrabold sm:text-2xl">ایجاد غرفه</h1>
      <p className="mb-6 text-sm leading-6 text-gray-600">
        اطلاعات غرفه‌ات را وارد کن؛ ثبت‌نام ساده است و در دو مرحله انجام می‌شود.
      </p>

      <section className="mb-6 rounded-2xl bg-primary/15 p-5">
        <h2 className="mb-2 text-base font-bold">راهنمای انتخاب نام غرفه</h2>
        <p className="mb-2 text-sm text-gray-700">
          رعایت این موارد می‌تونه به افزایش فروشت کمک کنه:
        </p>
        <ul className="flex list-disc flex-col gap-1.5 pr-5 text-sm leading-6 text-gray-700">
          {GUIDE.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <form
        className="flex flex-col gap-4 rounded-2xl bg-bg p-5 shadow-md"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canContinue) return;
          const draft = {
            name: name.trim(),
            slug: slug.trim(),
            province,
            city: city.trim(),
            postalAddress: postalAddress.trim(),
            postalCode: normalizeDigits(postalCode).trim(),
          };
          try {
            sessionStorage.setItem("bp:booth-draft", JSON.stringify(draft));
          } catch {
            // اگر حافظه‌ی نشست در دسترس نبود، مرحله‌ی بعد به همین فرم برمی‌گردد.
          }
          router.push("/booth/verify");
        }}
      >
        <Input
          label="نام غرفه"
          name="name"
          value={name}
          onChange={(event) => {
            const value = event.target.value;
            setName(value);
            if (!slugTouched) setSlug(suggestSlug(value));
          }}
          onBlur={() => markTouched("name")}
          error={visibleError("name")}
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="booth-slug" className="text-sm font-medium">
            آدرس اینترنتی غرفه
          </label>
          <div
            dir="ltr"
            className={`flex items-center overflow-hidden rounded-xl border bg-bg focus-within:border-primary ${
              visibleError("slug") ? "border-red-500" : "border-gray-300"
            }`}
          >
            <span className="shrink-0 border-r border-gray-200 bg-gray-50 px-2 py-3 text-xs text-gray-500">
              bazarparvane.ir/booth/
            </span>
            <input
              id="booth-slug"
              name="slug"
              value={slug}
              onChange={(event) => {
                setSlug(event.target.value);
                setSlugTouched(true);
              }}
              onBlur={() => markTouched("slug")}
              className="h-11 min-w-0 flex-1 bg-bg px-2 text-sm outline-none"
            />
          </div>
          {slugResult.error === MESSAGES.duplicateSlug && slugResult.suggestion ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-600">
                پیشنهاد: <span dir="ltr">{slugResult.suggestion}</span>
              </span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSlug(slugResult.suggestion ?? "");
                  setSlugTouched(true);
                }}
              >
                استفاده از پیشنهاد
              </Button>
            </div>
          ) : null}
          {visibleError("slug") ? (
            <p role="alert" className="text-xs text-red-600">
              {visibleError("slug")}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="استان"
            name="province"
            placeholder="انتخاب استان"
            options={provinces.map((item) => ({ value: item, label: item }))}
            value={province}
            onChange={(event) => setProvince(event.target.value)}
            onBlur={() => markTouched("province")}
            error={visibleError("province")}
          />
          <Input
            label="شهر"
            name="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            onBlur={() => markTouched("city")}
            error={visibleError("city")}
          />
        </div>

        <Textarea
          label="آدرس پستی"
          name="postalAddress"
          value={postalAddress}
          onChange={(event) => setPostalAddress(event.target.value)}
          onBlur={() => markTouched("postalAddress")}
          error={visibleError("postalAddress")}
        />

        <Input
          label="کد پستی"
          name="postalCode"
          dir="ltr"
          inputMode="numeric"
          maxLength={10}
          value={postalCode}
          onChange={(event) => setPostalCode(event.target.value)}
          onBlur={() => markTouched("postalCode")}
          error={visibleError("postalCode")}
        />

        <fieldset className="flex flex-col gap-3 rounded-2xl border border-gray-200 p-4">
          <legend className="px-1 text-sm font-bold">شرایط همکاری</legend>
          {TERMS.map((term, index) => (
            <label key={term} className="flex items-start gap-2 text-sm leading-6">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-primary)]"
                checked={accepted[index]}
                onChange={(event) =>
                  setAccepted((current) =>
                    current.map((value, i) => (i === index ? event.target.checked : value)),
                  )
                }
              />
              <span>{term}</span>
            </label>
          ))}
          {!allAccepted ? (
            <p className="text-xs font-medium text-gray-600">برای ادامه هر سه شرط را بپذیرید</p>
          ) : null}
        </fieldset>

        <Button type="submit" className="w-full" disabled={!canContinue}>
          مرحله‌ی بعد
        </Button>
      </form>
    </div>
  );
}
