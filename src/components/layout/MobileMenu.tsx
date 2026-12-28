"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";

export default function MobileMenu({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="presentation" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col gap-4 overflow-y-auto bg-bg p-4 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-label="منو"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8" />
            <span className="text-sm font-extrabold">بازار پروانه تهران</span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="w-8 px-0"
            aria-label="بستن منو"
            onClick={onClose}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
