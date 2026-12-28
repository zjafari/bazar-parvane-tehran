import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    id: "homemade-food",
    slug: "homemade-food",
    image: "/images/categories/homemade-food.webp",
    title: "خوراکی‌های خانگی",
    subcategories: [
      { id: "torshi", title: "ترشی" },
      { id: "moraba", title: "مربا" },
      { id: "cake", title: "کیک" },
      { id: "shirini", title: "شیرینی" },
      { id: "lavashak", title: "لواشک" },
      { id: "biscuit", title: "بیسکویت" },
    ],
  },
  {
    id: "decor",
    slug: "decor",
    image: "/images/categories/decor.webp",
    title: "محصولات دکوری",
    subcategories: [
      { id: "painting", title: "تابلو نقاشی" },
      { id: "vase", title: "گلدان" },
      { id: "pottery", title: "ظروف سفالی" },
      { id: "candle", title: "شمع" },
      { id: "resin", title: "رزین" },
      { id: "lamp", title: "آباژور" },
      { id: "candelabra", title: "شمعدان" },
      { id: "mat-weaving", title: "حصیربافی" },
      { id: "incense", title: "عود و جا عودی" },
      { id: "tablecloth", title: "رومیزی" },
      { id: "cushion", title: "کوسن" },
      { id: "runner", title: "رانر" },
      { id: "ceramic", title: "سرامیک" },
      { id: "wood", title: "چوب" },
    ],
  },
  {
    id: "women-clothing",
    slug: "women-clothing",
    image: "/images/categories/women-clothing.webp",
    title: "لباس زنانه",
    subcategories: [
      { id: "coat", title: "پالتو" },
      { id: "blouse", title: "شومیز" },
      { id: "shawl", title: "شال" },
      { id: "top", title: "بلوز" },
      { id: "knitwear", title: "بافت" },
      { id: "hat", title: "کلاه" },
      { id: "slippers", title: "پاپوش بافتنی" },
    ],
  },
  {
    id: "handmade-bag",
    slug: "handmade-bag",
    image: "/images/categories/handmade-bag.webp",
    title: "کیف دست‌دوز",
    subcategories: [
      { id: "fabric-bag", title: "پارچه‌ای" },
      { id: "leather-bag", title: "چرمی" },
    ],
  },
  {
    id: "accessories",
    slug: "accessories",
    image: "/images/categories/accessories.webp",
    title: "اکسسوری زنانه",
    subcategories: [
      { id: "resin-acc", title: "رزین" },
      { id: "leather-acc", title: "چرم" },
      { id: "wood-acc", title: "چوب" },
      { id: "balochi-jewelry", title: "زیورآلات بدلی بلوچی" },
      { id: "embroidery", title: "سوزن‌دوزی" },
      { id: "gisheh-sar", title: "گیسه‌سر" },
      { id: "tel", title: "تل" },
      { id: "headband", title: "هدبند" },
    ],
  },
  {
    id: "stationery",
    slug: "stationery",
    image: "/images/categories/stationery.webp",
    title: "لوازم التحریر فانتزی",
    subcategories: [],
  },
  {
    id: "cosmetics",
    slug: "cosmetics",
    image: "/images/categories/cosmetics.webp",
    title: "آرایشی و بهداشتی دست‌ساز و ارگانیک",
    subcategories: [],
  },
];

export function getCategory(idOrSlug: string): Category | undefined {
  return categories.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

export function getSubcategoryTitle(categoryId: string, subcategoryId: string): string {
  const category = getCategory(categoryId);
  if (!category || !subcategoryId) return "";
  return category.subcategories.find((s) => s.id === subcategoryId)?.title ?? "";
}
