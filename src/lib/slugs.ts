const SLUG_PATTERN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;

export function isValidSlug(slug: string): boolean {
  if (slug.length < 3 || slug.length > 30) return false;
  return SLUG_PATTERN.test(slug);
}

export function suggestSlug(name: string, random: () => number = Math.random): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30)
    .replace(/-+$/g, "");

  if (!/[a-z]/.test(base) || base.length < 3) {
    const digits = Math.min(9999, Math.floor(random() * 10000))
      .toString()
      .padStart(4, "0");
    return `booth-${digits}`;
  }
  return base;
}

export function isSlugTaken(slug: string, existingSlugs: string[]): boolean {
  return existingSlugs.includes(slug);
}

export function suggestAltSlug(slug: string, existingSlugs: string[]): string {
  for (let n = 2; n < 100; n++) {
    const suffix = `-${n}`;
    const base = slug.slice(0, 30 - suffix.length).replace(/-+$/g, "");
    const candidate = `${base}${suffix}`;
    if (!existingSlugs.includes(candidate)) return candidate;
  }
  return `${slug.slice(0, 24)}-new`;
}
