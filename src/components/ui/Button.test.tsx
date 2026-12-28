import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Button, { ButtonLink } from "@/components/ui/Button";

describe("Button", () => {
  it("دکمه‌ی پیش‌فرض اندازه‌ی md (ارتفاع ۴۴px) و رنگ نارنجی دارد", () => {
    render(<Button>تأیید</Button>);
    const button = screen.getByRole("button", { name: "تأیید" });
    expect(button).toHaveClass("h-11", "bg-primary", "rounded-xl");
  });

  it("اندازه‌های sm و lg ارتفاع ثابت ۳۲px و ۵۲px دارند", () => {
    render(
      <>
        <Button size="sm">کوچک</Button>
        <Button size="lg">بزرگ</Button>
      </>,
    );
    expect(screen.getByRole("button", { name: "کوچک" })).toHaveClass("h-8");
    expect(screen.getByRole("button", { name: "بزرگ" })).toHaveClass("h-13");
  });

  it("نوع secondary رنگ سبز و همان ارتفاع مشترک را دارد", () => {
    render(<Button variant="secondary">جستجو</Button>);
    expect(screen.getByRole("button", { name: "جستجو" })).toHaveClass("bg-accent", "h-11", "rounded-xl");
  });

  it("کلیک را اجرا می‌کند و در حالت غیرفعال اجرا نمی‌کند", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>پرداخت</Button>);
    await user.click(screen.getByRole("button", { name: "پرداخت" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button onClick={onClick} disabled>
        پرداخت
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "پرداخت" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("ButtonLink با همان کلاس‌های Button لینک می‌سازد", () => {
    render(
      <ButtonLink href="/products" variant="secondary" size="sm">
        مشاهده‌ی محصولات
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "مشاهده‌ی محصولات" });
    expect(link).toHaveAttribute("href", "/products");
    expect(link).toHaveClass("bg-accent", "h-8", "rounded-xl");
  });
});
