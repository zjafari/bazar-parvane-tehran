"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function ProductImage({
  src,
  alt,
  className = "",
  iconClassName = "h-10 w-10",
}: {
  src?: string;
  alt: string;
  className?: string;
  iconClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-primary/30 via-bg to-accent/40 ${className}`}
      >
        <Sparkles className={`text-primary ${iconClassName}`} aria-hidden="true" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
