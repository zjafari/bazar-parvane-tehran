"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingCart } from "lucide-react";
import Logo from "@/components/layout/Logo";
import MobileMenu from "@/components/layout/MobileMenu";
import Button, { ButtonLink } from "@/components/ui/Button";
import { cartCount } from "@/lib/cart";
import { formatNumber, toPersianDigits } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function Header() {
  const { session, cart, booth, logout } = useApp();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cartCount(cart);

  const navLinks = (
    <>
      <Link
        href="/"
        className="rounded-lg px-2 py-1 text-sm font-medium hover:bg-primary/10"
        onClick={() => setMenuOpen(false)}
      >
        خانه
      </Link>
      <Link
        href="/products"
        className="rounded-lg px-2 py-1 text-sm font-medium hover:bg-primary/10"
        onClick={() => setMenuOpen(false)}
      >
        محصولات
      </Link>
      <Link
        href="/#categories"
        className="rounded-lg px-2 py-1 text-sm font-medium hover:bg-primary/10"
        onClick={() => setMenuOpen(false)}
      >
        دسته‌بندی‌ها
      </Link>
    </>
  );

  const authLinks = session ? (
    <>
      <span className="text-xs font-medium text-gray-600" dir="ltr">
        {toPersianDigits(session.phone)}
      </span>
      <ButtonLink href="/account/orders" size="sm" variant="secondary" onClick={() => setMenuOpen(false)}>
        سفارش‌های من
      </ButtonLink>
      {booth ? (
        <ButtonLink href="/seller" size="sm" onClick={() => setMenuOpen(false)}>
          پنل فروشنده
        </ButtonLink>
      ) : (
        <ButtonLink href="/booth/new" size="sm" onClick={() => setMenuOpen(false)}>
          ایجاد غرفه
        </ButtonLink>
      )}
      <Button
        size="sm"
        variant="secondary"
        onClick={() => {
          logout();
          setMenuOpen(false);
          router.push("/");
        }}
      >
        خروج
      </Button>
    </>
  ) : (
    <ButtonLink href="/login" size="sm" onClick={() => setMenuOpen(false)}>
      ورود | ثبت‌نام
    </ButtonLink>
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Logo className="h-9 w-9" />
            <span className="truncate text-sm font-extrabold sm:text-lg">بازار پروانه تهران</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
            {navLinks}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ButtonLink
            href="/cart"
            variant="primary"
            className="relative px-3 sm:px-4"
            aria-label="سبد خرید"
          >
            <ShoppingCart className="h-6 w-6" aria-hidden="true" />
            <span className="hidden text-sm font-extrabold min-[350px]:inline">سبد خرید</span>
            {count > 0 ? (
              <span className="absolute -left-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1 text-xs font-extrabold shadow">
                {formatNumber(count)}
              </span>
            ) : null}
          </ButtonLink>

          <div className="hidden items-center gap-2 lg:flex">{authLinks}</div>

          <Button
            variant="secondary"
            className="w-11 px-0 lg:hidden"
            aria-label="باز کردن منو"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)}>
        <nav className="flex flex-col gap-1" aria-label="ناوبری موبایل">
          {navLinks}
        </nav>
        <div className="flex flex-col items-stretch gap-2 border-t border-gray-100 pt-4">
          {authLinks}
        </div>
      </MobileMenu>
    </>
  );
}
