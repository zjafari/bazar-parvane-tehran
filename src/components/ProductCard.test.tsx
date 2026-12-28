import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const sample = products[0];

describe("ProductCard", () => {
  it("نام، قیمت فارسی و نام غرفه را نشان می‌دهد", () => {
    render(<ProductCard product={sample} boothName="شیرینی خانگی پروانه" />);
    expect(screen.getByText(sample.title)).toBeInTheDocument();
    expect(screen.getByText("۱۲۰٬۰۰۰ تومان")).toBeInTheDocument();
    expect(screen.getByText("شیرینی خانگی پروانه")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", `/products/${sample.id}`);
  });

  it("برای محصول بدون تصویر، تصویر جایگزین با نام محصول نشان می‌دهد", () => {
    render(<ProductCard product={{ ...sample, image: undefined }} />);
    const placeholder = screen.getByRole("img", { name: sample.title });
    expect(placeholder).toBeInTheDocument();
    expect(placeholder.querySelector("svg")).not.toBeNull();
  });

  it("اگر تصویر داشته باشد آن را با متن جایگزین نام محصول نشان می‌دهد", () => {
    render(<ProductCard product={{ ...sample, image: "/sample.jpg" }} />);
    const image = screen.getByRole("img", { name: sample.title });
    expect(image).toHaveAttribute("src", "/sample.jpg");
  });
});
