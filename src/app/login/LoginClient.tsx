"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { formatNumber, toPersianDigits } from "@/lib/format";
import { useApp } from "@/lib/store";
import { isValidCode, isValidMobile, MESSAGES, normalizeDigits } from "@/lib/validation";

function safeNext(value: string | null): string {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/";
}

export default function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const { login } = useApp();

  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const phoneValid = isValidMobile(phone);
  const phoneError = phone.length > 0 && !phoneValid ? MESSAGES.invalidMobile : null;
  const codeValid = isValidCode(code);
  const codeError = code.length > 0 && !codeValid ? MESSAGES.invalidCode : null;

  return (
    <div className="mx-auto w-full max-w-md px-4 py-10">
      <div className="rounded-2xl bg-bg p-6 shadow-md">
        <h1 className="mb-1 text-xl font-extrabold">ورود یا ثبت‌نام</h1>
        <p className="mb-6 text-sm leading-6 text-gray-600">
          با شماره‌ی همراه وارد شوید؛ برای خرید و ساخت غرفه همین ورود کافی است.
        </p>

        {step === "phone" ? (
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!phoneValid) return;
              setCode("");
              setStep("code");
              setCountdown(60);
            }}
          >
            <Input
              label="شماره‌ی همراه"
              name="phone"
              dir="ltr"
              inputMode="tel"
              autoComplete="tel"
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              error={phoneError}
            />
            <Button type="submit" className="w-full" disabled={!phoneValid}>
              دریافت کد تأیید
            </Button>
          </form>
        ) : (
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!codeValid) return;
              login(normalizeDigits(phone).trim());
              router.replace(next);
            }}
          >
            <p className="text-xs leading-5 text-gray-600">
              کد تأیید به شماره‌ی <span dir="ltr">{toPersianDigits(phone)}</span> فرستاده شد.
            </p>
            <p className="rounded-xl bg-primary/15 px-3 py-2 text-xs leading-5">
              در نسخه‌ی نمایشی هر کد ۵ رقمی پذیرفته می‌شود؛ مثلاً ۱۲۳۴۵
            </p>
            <Input
              label="کد تأیید"
              name="code"
              dir="ltr"
              inputMode="numeric"
              maxLength={5}
              placeholder="۱۲۳۴۵"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              error={codeError}
            />
            <Button type="submit" className="w-full" disabled={!codeValid}>
              تأیید
            </Button>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={countdown > 0}
                onClick={() => setCountdown(60)}
              >
                ارسال دوباره
              </Button>
              {countdown > 0 ? (
                <span className="text-xs text-gray-500">
                  ارسال دوباره تا {formatNumber(countdown)} ثانیه
                </span>
              ) : null}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setStep("phone");
                  setCountdown(0);
                  setCode("");
                }}
              >
                ویرایش شماره
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
