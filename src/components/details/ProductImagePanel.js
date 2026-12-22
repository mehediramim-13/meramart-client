"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff, ZoomIn } from "lucide-react";
import WishlistButton from "@/components/product/WishlistButton";
import { getDiscountPercent, hasProductDiscount } from "@/lib/format";
import { cn } from "@/lib/cn";

export default function ProductImagePanel({ product }) {
  const [origin, setOrigin] = useState("50% 50%");
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);

  const discounted = hasProductDiscount(product);
  const discountPct = getDiscountPercent(product);
  const inStock = Number(product?.stock || 0) > 0;

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }

  return (
    <div
      onMouseEnter={() => setZoomed(true)}
      onMouseLeave={() => {
        setZoomed(false);
        setOrigin("50% 50%");
      }}
      onMouseMove={handleMove}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-elevated shadow-soft"
    >
      {!failed && product?.image ? (
        <Image
          src={product.image}
          alt={product.name || "Product"}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          unoptimized
          onError={() => setFailed(true)}
          style={{ transformOrigin: origin }}
          className={cn(
            "object-cover transition-transform duration-300 ease-out",
            zoomed && "scale-125 cursor-zoom-in",
            !inStock && "opacity-60 grayscale-[25%]"
          )}
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-2 text-muted">
          <ImageOff className="size-10 opacity-60" />
          <span className="text-sm">Image unavailable</span>
        </div>
      )}

      {discounted && discountPct > 0 && (
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold text-accent-foreground tabular-nums shadow-soft">
          Save {discountPct}%
        </span>
      )}

      <div className="absolute right-4 top-4 z-10">
        <WishlistButton product={product} />
      </div>

      {!inStock ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
          <span className="rounded-full bg-surface/95 px-5 py-2 text-sm font-bold uppercase tracking-wider text-danger shadow-lift">
            Out of stock
          </span>
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-full border border-border/70 bg-surface/85 px-3 py-1.5 text-xs font-medium text-foreground shadow-soft backdrop-blur-md lg:inline-flex">
          <ZoomIn className="size-3.5 text-primary" aria-hidden="true" />
          Hover to zoom
        </div>
      )}
    </div>
  );
}
