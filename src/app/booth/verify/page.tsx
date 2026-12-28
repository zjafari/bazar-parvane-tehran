"use client";
/* eslint-disable react-hooks/set-state-in-effect -- خواندن پیش‌نویس غرفه از sessionStorage فقط در اثر (effect) ممکن است */

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useApp } from "@/lib/store";
import { validateVerifyForm } from "@/lib/validation";

type BoothDraft = {
  name: string;
  slug: string;
  province: string;
  city: string;
  postalAddress: string;
  postalCode: string;
};

const fileClass =
  "block w-full cursor-pointer rounded-xl border border-gray-300 bg-bg text-xs text-gray-600 file:mr-3 file:cursor-pointer file:rounded-l-none file:border-0 file:bg-accent/30 file:px-3 file:py-3 file:text-xs file:font-bold file:text-ink";

export default function BoothVerifyPage() {
  const router = useRouter();
  const { hydrated, session, booth, saveBooth } = useApp();

  const [draft, setDraft] = useState<BoothDraft | null>(null);
  const [checked, setChecked] = useState(false);
  const [nationalId, setNationalId] = useState("");
  const [nationalCardName, setNationalCardName] = useState("");
  const [selfieName, setSelfieName] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      router.replace("/login?next=/booth/new");
      return;
    }
    try {
      const raw = sessionStorage.getItem("bp:booth-draft");
      setDraft(raw ? (JSON.parse(raw) as BoothDraft) : null);
    } catch {
      setDraft(null);
    }
    setChecked(true);
  }, [hydrated, session, router]);

  useEffect(() => {
    if (!hydrated || !checked || !session || submitted) return;
    if (!draft) router.replace("/booth/new");
    else if (booth) router.replace("/seller");
  }, [hydrated, checked, session, submitted, draft, booth, router]);

  const values = { nationalId, nationalCardName, selfieName };
  const errors = validateVerifyForm(values);
  const hasErrors = Object.keys(errors).length > 0;

  const visibleError = (field: keyof typeof values): string | undefined => {
    if (!errors[field]) return undefined;
    if (field === "nationalId") {
      return nationalId.trim().length > 0 ? errors[field] : undefined;
    }
    if (touched[field]) return errors[field];
    return nationalId.trim().length > 0 ? errors[field] : undefined;
  };

  if (!hydrated || !checked || !session || !draft || (booth && !submitted)) {
    return (
      <p className="mx-auto w-full max-w-xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-8">
      <h1 className="mb-2 text-xl font-extrabold sm:text-2xl">احراز هویت و فعال‌سازی غرفه</h1>
      <p className="mb-6 text-sm leading-6 text-gray-600">
        غرفه‌ی «{draft.name}» آماده‌ی فعال‌سازی است. این مرحله در نسخه‌ی نمایشی فقط برای آشنایی با فرم است و
        فایلی ارسال نمی‌شود.
      </p>

      <form
        className="flex flex-col gap-4 rounded-2xl bg-bg p-5 shadow-md"
        onSubmit={(event) => {
          event.preventDefault();
          if (hasErrors) return;
          setSubmitted(true);
          saveBooth({
            slug: draft.slug,
            name: draft.name,
            province: draft.province,
            city: draft.city,
            postalAddress: draft.postalAddress,
            postalCode: draft.postalCode,
            phone: session.phone,
          });
          try {
            sessionStorage.removeItem("bp:booth-draft");
          } catch {
            // نادیده گرفته می‌شود.
          }
          router.push("/booth/success");
        }}
      >
        <Input
          label="کد ملی"
          name="nationalId"
          dir="ltr"
          inputMode="numeric"
          maxLength={10}
          value={nationalId}
          onChange={(event) => setNationalId(event.target.value)}
          error={visibleError("nationalId")}
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="national-card" className="text-sm font-medium">
            کارت ملی
          </label>
          <input
            id="national-card"
            type="file"
            accept="image/*"
            className={fileClass}
            onChange={(event) => {
              setNationalCardName(event.target.files?.[0]?.name ?? "");
              setTouched((current) => ({ ...current, nationalCardName: true }));
            }}
          />
          {visibleError("nationalCardName") ? (
            <p role="alert" className="text-xs text-red-600">
              {visibleError("nationalCardName")}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="selfie" className="text-sm font-medium">
            سلفی
          </label>
          <input
            id="selfie"
            type="file"
            accept="image/*"
            className={fileClass}
            onChange={(event) => {
              setSelfieName(event.target.files?.[0]?.name ?? "");
              setTouched((current) => ({ ...current, selfieName: true }));
            }}
          />
          {visibleError("selfieName") ? (
            <p role="alert" className="text-xs text-red-600">
              {visibleError("selfieName")}
            </p>
          ) : null}
        </div>

        <Button type="submit" className="w-full" disabled={hasErrors}>
          ثبت و فعال‌سازی غرفه
        </Button>
      </form>
    </div>
  );
}
