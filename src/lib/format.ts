export function formatNumber(value: number): string {
  return value.toLocaleString("fa-IR", { useGrouping: false });
}

export function formatToman(price: number): string {
  return `${price.toLocaleString("fa-IR")} تومان`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export function toPersianDigits(value: string): string {
  return value.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
