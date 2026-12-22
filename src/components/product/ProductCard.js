"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  ImageOff,
  ShoppingCart,
  Store,
} from "lucide-react";
import Button from "@/components/ui/Button";
import WishlistButton from "./WishlistButton";
import { useCart } from "@/hooks/useCart";
import {
  formatBDT,
  getDiscountPercent,
  getEffectivePrice,
  getProductId,
  hasProductDiscount,
} from "@/lib/format";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

export default function ProductCard({
  product,
  actionMode = "addToCart",
  showWishlist = true,
  compact = false,
  index = 0,
  animateInView = true,
  className,
}) {
  const { addToCart } = useCart();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const resetRef = useRef(null);

  useEffect(() => () => clearTimeout(resetRef.current), []);

  const id = getProductId(product);
  const detailHref = `/products/${id}`;
  const inStock =
    typeof product?.inStock === "boolean"
      ? product.inStock
      : Number(product?.stock || 0) > 0;
  const stockCount = Number(product?.stock ?? (inStock ? 10 : 0));
  const isLowStock = inStock && stockCount > 0 && stockCount <= 5;
  const discounted = hasProductDiscount(product);
  const discountPct = getDiscountPercent(product);
  const effectivePrice = getEffectivePrice(product);
  const categoryName =
    typeof product?.category === "object"
      ? product?.category?.name
      : product?.categoryName || "";
  const storeName =
    typeof product?.store === "object"
      ? product?.store?.name
      : product?.storeName || "";

  async function handleAdd() {
    if (!inStock || adding) return;
    setAdding(true);
    try {
      const ok = await addToCart(product, 1);
      if (ok) {
        setAdded(true);
        clearTimeout(resetRef.current);
        resetRef.current = setTimeout(() => setAdded(false), 1800);
      }
    } finally {
      setAdding(false);
    }
  }

  const cardInner = (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-[transform,border-color,box-shadow] duration-250 ease-out",
        "hover:-translate-y-1 hover:border-accent/55 hover:shadow-lift focus-within:border-primary",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-elevated">
        <Link
          href={detailHref}
          aria-label={`View ${product?.name || "product"}`}
          className="block size-full"
        >
          {!imgLoaded && !imgFailed && (
            <div
              aria-hidden="true"
              className="skeleton-shimmer animate-shimmer absolute inset-0"
            />
          )}

          {!imgFailed && product?.image ? (
            <Image
              src={product.image}
              alt={product?.name || "Grocery item"}
              fill
              sizes={
                compact
                  ? "(max-width: 640px) 50vw, 240px"
                  : "(max-width: 400px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              }
              unoptimized
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                setImgFailed(true);
                setImgLoaded(true);
              }}
              className={cn(
                "object-cover transition-transform duration-500 ease-out group-hover:scale-105",
                !inStock && "opacity-55 grayscale-[30%]"
              )}
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-1.5 text-muted">
              <ImageOff className="size-7 opacity-60" aria-hidden="true" />
              <span className="text-xs">No image</span>
            </div>
          )}
        </Link>

        {discounted && discountPct > 0 && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold leading-none text-accent-foreground tabular-nums shadow-soft">
            -{discountPct}%
          </span>
        )}

        {showWishlist && (
          <div className="absolute right-2.5 top-2.5 z-10">
            <WishlistButton product={product} />
          </div>
        )}

        {!inStock && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[1px]">
            <span className="rounded-full border border-white/25 bg-surface/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-danger shadow-soft">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col",
          compact ? "gap-2 p-3.5" : "gap-2.5 p-4"
        )}
      >
        {categoryName && (
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
            {categoryName}
          </span>
        )}

        <Link
          href={detailHref}
          className="line-clamp-2 font-display text-base font-semibold leading-snug text-foreground transition-colors hover:text-primary"
        >
          {product?.name}
        </Link>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted">
          {storeName && (
            <span className="inline-flex min-w-0 items-center gap-1">
              <Store className="size-3.5 shrink-0 text-primary/80" aria-hidden="true" />
              <span className="truncate">{storeName}</span>
            </span>
          )}
          {product?.unit && (
            <span className="rounded-md border border-border bg-elevated px-2 py-0.5 text-[11px] font-medium text-foreground">
              {product.unit}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium">
          <span
            aria-hidden="true"
            className={cn(
              "size-2 shrink-0 rounded-full",
              !inStock
                ? "bg-danger"
                : isLowStock
                  ? "bg-accent"
                  : "bg-success"
            )}
          />
          <span
            className={cn(
              !inStock
                ? "text-danger"
                : isLowStock
                  ? "text-accent-text"
                  : "text-success"
            )}
          >
            {!inStock
              ? "Out of stock"
              : isLowStock
                ? `Only ${stockCount} left`
                : "In stock"}
          </span>
        </div>

        <div className="mt-auto space-y-3 pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold leading-none text-foreground tabular-nums">
              {formatBDT(effectivePrice)}
            </span>
            {discounted && (
              <span className="text-sm text-muted line-through tabular-nums">
                {formatBDT(product.price)}
              </span>
            )}
          </div>

          {actionMode === "viewDetails" ? (
            <Button variant="outline" href={detailHref} fullWidth size="sm">
              <span>View Details</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          ) : actionMode === "shopNow" ? (
            <Button variant="accent" href={detailHref} fullWidth size="sm">
              <span>Shop Now</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="primary"
              fullWidth
              size="sm"
              disabled={!inStock}
              loading={adding}
              success={added}
              successLabel="Added"
              onClick={handleAdd}
            >
              <ShoppingCart className="size-4" aria-hidden="true" />
              <span>{inStock ? "Add to Cart" : "Out of Stock"}</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );

  if (!animateInView) {
    return cardInner;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.03, 0.18),
        ease: EASE_OUT,
      }}
      className="h-full"
    >
      {cardInner}
    </motion.div>
  );
}
