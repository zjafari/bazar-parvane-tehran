import { formatToman } from "@/lib/format";

export default function Price({ value }: { value: number }) {
  return <span className="font-bold text-ink">{formatToman(value)}</span>;
}
