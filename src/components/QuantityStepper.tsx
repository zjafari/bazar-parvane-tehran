"use client";

import { Minus, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import { formatNumber } from "@/lib/format";

export default function QuantityStepper({
  qty,
  onIncrease,
  onDecrease,
}: {
  qty: number;
  onIncrease: () => void;
  onDecrease: () => void;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-gray-200 p-1">
      <Button
        variant="secondary"
        size="sm"
        className="w-8 px-0"
        aria-label="افزایش تعداد"
        onClick={onIncrease}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </Button>
      <span className="min-w-6 text-center text-sm font-bold">{formatNumber(qty)}</span>
      <Button
        variant="secondary"
        size="sm"
        className="w-8 px-0"
        aria-label="کاهش تعداد"
        onClick={onDecrease}
        disabled={qty <= 1}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
