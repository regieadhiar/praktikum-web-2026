"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";

interface PortfolioImageProps {
  src?: string;
  alt: string;
  fallbackLabel: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function PortfolioImage({
  src,
  alt,
  fallbackLabel,
  sizes = "(max-width: 640px) 100vw, 320px",
  priority = false,
  className = "",
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-muted text-muted-foreground ${className}`}
        aria-label={alt}
      >
        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
          <Layers className="size-6 opacity-60" aria-hidden="true" />
          <span className="text-xs font-medium tracking-tight">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
