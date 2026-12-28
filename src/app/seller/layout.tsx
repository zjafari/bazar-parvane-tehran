"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useApp } from "@/lib/store";

const links = [
  { href: "/seller", label: "داشبورد" },
  { href: "/seller/products/new", label: "افزودن محصول" },
  { href: "/seller/orders", label: "سفارش‌ها" },
  { href: "/seller/settings", label: "تنظیمات غرفه" },
];

export default function SellerLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { hydrated, session, booth } = useApp();

  useEffect(() => {
    if (!hydrated) return;
    if (!session) router.replace(`/login?next=${pathname}`);
    else if (!booth) router.replace("/booth/new");
  }, [hydrated, session, booth, pathname, router]);

  if (!hydrated || !session || !booth) {
    return (
      <p className="mx-auto w-full max-w-6xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[220px_1fr]">
      <aside>
        <nav
          className="flex flex-wrap gap-2 rounded-2xl bg-bg p-3 shadow-md lg:flex-col"
          aria-label="پنل فروشنده"
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-primary text-ink" : "hover:bg-primary/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
