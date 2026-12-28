"use client";

import { useState } from "react";
import { AtSign, MessageCircle, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { toPersianDigits } from "@/lib/format";
import type { Booth } from "@/lib/types";

export default function ContactBox({ booth }: { booth: Booth }) {
  const [open, setOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 p-4">
      <Button variant="secondary" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <Phone className="h-4 w-4" aria-hidden="true" />
        تماس مستقیم
      </Button>
      {open ? (
        <div className="mt-4 flex flex-col items-start gap-3">
          {showPhone ? (
            <a href={`tel:${booth.phone}`} dir="ltr" className="text-sm font-bold underline">
              {toPersianDigits(booth.phone)}
            </a>
          ) : (
            <Button size="sm" onClick={() => setShowPhone(true)}>
              نمایش شماره تماس
            </Button>
          )}
          {booth.instagram ? (
            <a
              href={`https://instagram.com/${booth.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <AtSign className="h-4 w-4" aria-hidden="true" />
              اینستاگرام
            </a>
          ) : null}
          {booth.whatsapp ? (
            <a
              href={`https://wa.me/${booth.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              واتساپ
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
