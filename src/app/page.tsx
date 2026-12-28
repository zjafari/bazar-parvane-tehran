import Link from "next/link";
import {
  ArrowLeft,
  HeartHandshake,
  Home as HomeIcon,
  Sparkles,
  Star,
  Truck,
  type LucideIcon,
} from "lucide-react";
import CategoryCard from "@/components/CategoryCard";
import FeaturedProducts from "@/components/FeaturedProducts";
import SearchBar from "@/components/SearchBar";
import Logo from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { categories } from "@/data/categories";

const advantages: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "محصولات خانگی و دست‌ساز",
    description: "محصولاتی که در خانه و کارگاه‌های کوچک، با دست و حوصله ساخته می‌شوند.",
    icon: HomeIcon,
  },
  {
    title: "خرید مستقیم از فروشنده",
    description: "بدون واسطه با غرفه‌دار ارتباط می‌گیرید و سفارش را مستقیم از او می‌گیرید.",
    icon: HeartHandshake,
  },
  {
    title: "ارسال از سراسر ایران",
    description: "غرفه‌داران از استان‌های مختلف محصولاتشان را برای شما می‌فرستند.",
    icon: Truck,
  },
];

const testimonials: { name: string; text: string }[] = [
  {
    name: "مریم از تهران",
    text: "ترشی و مربای خانگی را از یک غرفه‌ی تهران خریدم؛ تازه و خوشمزه بود و زود به دستم رسید.",
  },
  {
    name: "زهرا از اصفهان",
    text: "کیف چرم دست‌دوز دقیقاً همانی بود که در صفحه‌ی محصول دیدم. از خریدم راضی‌ام.",
  },
  {
    name: "نگار از شیراز",
    text: "سفارش کرم گیاهی را ثبت کردم و فروشنده مستقیم با من هماهنگ کرد. تجربه‌ی خوبی بود.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-bl from-primary/30 via-bg to-accent/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-primary/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -right-24 h-96 w-96 rounded-full bg-accent/40 blur-3xl"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg/85 px-3 py-1 text-xs font-bold text-gray-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              محصولات خانگی و دست‌ساز ایرانی
            </span>
            <h1 className="mt-4 flex items-center gap-3 text-3xl font-black leading-tight sm:text-5xl">
              <Logo className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
              بازار پروانه تهران
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-700 sm:text-base">
              از ترشی و مربای خانگی تا بافت، سفال و صنایع دستی؛ مستقیم از غرفه‌داران سراسر ایران.
            </p>

            <div className="mt-6 max-w-2xl">
              <SearchBar />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-600">
              <span>۷ دسته‌بندی</span>
              <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
              <span>۲۸ محصول نمونه</span>
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              <span>فروشنده از سراسر ایران</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-4/3 overflow-hidden rounded-[2rem] shadow-xl ring-4 ring-bg/70 sm:rotate-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero.webp"
                alt="محصولات خانگی و دست‌ساز بازار پروانه تهران"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 right-4 flex items-center gap-2 rounded-2xl bg-bg/95 px-3 py-2 text-xs font-bold shadow-lg ring-1 ring-black/5 sm:-right-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/25">
                <HomeIcon className="h-4 w-4 text-ink" aria-hidden="true" />
              </span>
              خرید مستقیم از فروشنده
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl">دسته‌بندی‌ها</h2>
            <p className="mt-1 text-sm text-gray-600">
              هر چیزی که در خانه و کارگاه‌های کوچک ساخته می‌شود
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-bold text-ink hover:underline"
          >
            مشاهده‌ی همه‌ی محصولات
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="bg-accent/10 py-10">
        <div className="mx-auto w-full max-w-6xl px-4">
          <h2 className="mb-6 text-center text-xl font-extrabold sm:text-2xl">
            چرا بازار پروانه تهران؟
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {advantages.map((advantage) => (
              <div
                key={advantage.title}
                className="flex flex-col items-center gap-3 rounded-2xl bg-bg p-6 text-center shadow-md"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                  <advantage.icon className="h-7 w-7 text-ink" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold">{advantage.title}</h3>
                <p className="text-sm leading-6 text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts />

      <section className="mx-auto w-full max-w-6xl px-4 pb-10">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-l from-primary to-primary/75 px-6 py-10 sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full bg-bg/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-10 h-56 w-56 rounded-full bg-accent/30"
          />
          <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-right">
            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl">غرفه‌ی خود را بسازید</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-gray-800">
                محصولات خانگی و دست‌سازتان را در بازار پروانه تهران به خریدارها معرفی کنید؛
                ثبت‌نام ساده است و در چند دقیقه غرفه‌تان فعال می‌شود.
              </p>
            </div>
            <ButtonLink href="/booth/new" variant="secondary" size="lg">
              ایجاد غرفه
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-4">
        <h2 className="mb-6 text-xl font-extrabold sm:text-2xl">نظر فروشندگان</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-2xl bg-bg p-5 shadow-md">
              <div className="mb-2 flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-sm leading-6 text-gray-700">
                «{testimonial.text}»
              </blockquote>
              <figcaption className="mt-3 text-xs font-bold text-gray-500">
                {testimonial.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
