"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input, { Select, Textarea } from "@/components/ui/Input";
import { categories, getCategory } from "@/data/categories";
import type { Product } from "@/lib/types";
import { MESSAGES, parsePrice, validateProductForm } from "@/lib/validation";

export default function ProductForm({
  initial,
  boothSlug,
  onSubmit,
}: {
  initial?: Product;
  boothSlug: string;
  onSubmit: (product: Product) => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [subcategoryId, setSubcategoryId] = useState(initial?.subcategoryId ?? "");
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [image, setImage] = useState<string | undefined>(initial?.image);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const category = getCategory(categoryId);
  const hasSubcategories = Boolean(category && category.subcategories.length > 0);
  const values = { title, categoryId, subcategoryId, price, description };
  const errors = validateProductForm(values, hasSubcategories);
  const hasErrors = Object.keys(errors).length > 0;

  const showError = (field: keyof typeof values): string | undefined => {
    const error = errors[field];
    if (!error) return undefined;
    if (touched[field]) return error;
    if (field === "price") return price.trim().length > 0 ? error : undefined;
    if (field === "title" || field === "description") {
      return values[field].trim().length > 0 && error !== MESSAGES.required ? error : undefined;
    }
    return undefined;
  };

  const markTouched = (field: keyof typeof values) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (hasErrors) return;
        onSubmit({
          id: initial?.id ?? `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          title: title.trim(),
          price: parsePrice(price),
          categoryId,
          subcategoryId: hasSubcategories ? subcategoryId : "",
          description: description.trim(),
          image,
          boothSlug,
          createdAt: initial?.createdAt ?? new Date().toISOString(),
        });
      }}
    >
      <Input
        label="نام محصول"
        name="title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onBlur={() => markTouched("title")}
        error={showError("title")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="دسته‌بندی"
          name="categoryId"
          placeholder="انتخاب دسته‌بندی"
          options={categories.map((item) => ({ value: item.id, label: item.title }))}
          value={categoryId}
          onChange={(event) => {
            setCategoryId(event.target.value);
            setSubcategoryId("");
          }}
          onBlur={() => markTouched("categoryId")}
          error={showError("categoryId")}
        />
        {hasSubcategories && category ? (
          <Select
            label="زیردسته"
            name="subcategoryId"
            placeholder="انتخاب زیردسته"
            options={category.subcategories.map((item) => ({ value: item.id, label: item.title }))}
            value={subcategoryId}
            onChange={(event) => setSubcategoryId(event.target.value)}
            onBlur={() => markTouched("subcategoryId")}
            error={showError("subcategoryId")}
          />
        ) : null}
      </div>

      <Input
        label="قیمت (تومان)"
        name="price"
        dir="ltr"
        inputMode="numeric"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        onBlur={() => markTouched("price")}
        error={showError("price")}
      />

      <Textarea
        label="توضیحات"
        name="description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        onBlur={() => markTouched("description")}
        error={showError("description")}
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="product-image" className="text-sm font-medium">
          تصویر محصول (اختیاری)
        </label>
        <input
          id="product-image"
          type="file"
          accept="image/*"
          className="block w-full cursor-pointer rounded-xl border border-gray-300 bg-bg text-xs text-gray-600 file:mr-3 file:cursor-pointer file:border-0 file:bg-accent/30 file:px-3 file:py-3 file:text-xs file:font-bold file:text-ink"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => setImage(typeof reader.result === "string" ? reader.result : undefined);
            reader.readAsDataURL(file);
          }}
        />
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="پیش‌نمایش تصویر محصول" className="h-24 w-24 rounded-xl object-cover" />
        ) : null}
      </div>

      <Button type="submit" className="w-full" disabled={hasErrors}>
        ذخیره‌ی محصول
      </Button>
    </form>
  );
}
