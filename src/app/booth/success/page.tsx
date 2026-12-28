"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BadgeCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { useApp } from "@/lib/store";

export default function BoothSuccessPage() {
  const router = useRouter();
  const { hydrated, booth } = useApp();

  useEffect(() => {
    if (!hydrated) return;
    if (!booth) router.replace("/booth/new");
  }, [hydrated, booth, router]);

  if (!hydrated || !booth) {
    return (
      <p className="mx-auto w-full max-w-md px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-10">
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-bg p-6 text-center shadow-md">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/30">
          <BadgeCheck className="h-9 w-9 text-ink" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-extrabold">غرفه‌ی شما فعال شد</h1>
        <p className="text-sm leading-6 text-gray-600">
          غرفه‌ی «{booth.name}» با آدرس زیر آماده است:
          <br />
          <span dir="ltr" className="font-bold text-ink">
            bazarparvane.ir/booth/{booth.slug}
          </span>
        </p>
        <div className="flex w-full flex-col gap-2 sm:flex-row">
          <ButtonLink href={`/booth/${booth.slug}`} variant="secondary" className="flex-1">
            مشاهده‌ی غرفه
          </ButtonLink>
          <ButtonLink href="/seller" className="flex-1">
            ورود به پنل فروشنده
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
