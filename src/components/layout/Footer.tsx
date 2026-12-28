import Link from "next/link";
import { categories } from "@/data/categories";

const linkClass = "text-sm text-gray-600 hover:text-ink";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-100 bg-primary/10">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-base font-extrabold">بازار پروانه تهران</h2>
          <p className="text-sm leading-6 text-gray-600">
            ویترین محصولات خانگی و دست‌ساز؛ خرید مستقیم از فروشنده‌های سراسر ایران.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">دسترسی سریع</h3>
          <Link href="/" className={linkClass}>
            خانه
          </Link>
          <Link href="/products" className={linkClass}>
            محصولات
          </Link>
          <Link href="/booth/new" className={linkClass}>
            ایجاد غرفه
          </Link>
          <Link href="/login" className={linkClass}>
            ورود | ثبت‌نام
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">دسته‌بندی‌های محبوب</h3>
          {categories.slice(0, 4).map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className={linkClass}
            >
              {category.title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">بازار پارکینگ پروانه</h3>
          <p className="text-sm leading-6 text-gray-600">
            مدل مرجع ما غرفه‌داران بازار پارکینگ پروانه تهران است.
          </p>
          <a
            href="https://www.instagram.com/bazarparvane/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            اینستاگرام بازار پارکینگ پروانه
          </a>
        </div>
      </div>
      <div className="border-t border-primary/20">
        <p className="mx-auto w-full max-w-6xl px-4 py-4 text-center text-xs text-gray-600">
          © ۱۴۰۵ بازار پروانه تهران — تمام حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
