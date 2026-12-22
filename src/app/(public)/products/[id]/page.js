"use client";

import { Suspense, use, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronRight,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingCart,
  Star,
  Store,
} from "lucide-react";
import RequireAuth from "@/components/auth/RequireAuth";
import ProductImagePanel from "@/components/details/ProductImagePanel";
import ProductReviews from "@/components/details/ProductReviews";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import { useCart } from "@/hooks/useCart";
import { getProductById } from "@/services/catalog.service";
import { queryKeys } from "@/lib/query-keys";
import {
  formatBDT,
  getDiscountPercent,
  getEffectivePrice,
  hasProductDiscount,
} from "@/lib/format";
import { cn } from "@/lib/cn";

function ProductDetailsSkeleton() {
  return (
    <div className="container-page py-10">
      <Skeleton className="mb-6 h-5 w-64" />
      <div className="grid gap-10 lg:grid-cols-12">
        <Skeleton className="aspect-[4/3] w-full rounded-3xl lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-14 w-full rounded-2xl" />
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

function ProductDetailsContent({ id }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const resetRef = useRef(null);

  useEffect(() => () => clearTimeout(resetRef.current), []);

  const productQuery = useQuery({
    queryKey: queryKeys.product(id),
    queryFn: () => getProductById(id),
    enabled: Boolean(id),
  });

  if (productQuery.isLoading) {
    return <ProductDetailsSkeleton />;
  }

  if (productQuery.isError || !productQuery.data) {
    return (
      <div className="container-page py-16">
        <ErrorState
          title="Product not found"
          message={
            productQuery.error?.message ||
            "This grocery item may have been removed or is currently unavailable."
          }
          onRetry={productQuery.refetch}
          actionLabel="Back to Shop"
          actionHref="/shop"
        />
      </div>
    );
  }

  const product = productQuery.data;
  const stock = Number(product.stock || 0);
  const inStock = stock > 0;
  const isLowStock = inStock && stock <= 5;
  const discounted = hasProductDiscount(product);
  const discountPct = getDiscountPercent(product);
  const effectivePrice = getEffectivePrice(product);
  const maxQty = Math.max(1, Math.min(99, stock || 1));
  const safeQty = Math.min(qty, maxQty);

  async function handleAddToCart() {
    if (!inStock || adding) return;
    setAdding(true);
    try {
      const ok = await addToCart(product, safeQty);
      if (ok) {
        setAdded(true);
        clearTimeout(resetRef.current);
        resetRef.current = setTimeout(() => setAdded(false), 1800);
      }
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="pb-28 lg:pb-16">
      <div className="container-page space-y-12 py-8 sm:py-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted sm:text-sm"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link href="/shop" className="hover:text-primary">
            Shop
          </Link>
          {product.category?.name && (
            <>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <Link
                href={`/shop?category=${encodeURIComponent(product.category.slug || product.category._id)}`}
                className="hover:text-primary"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="truncate font-semibold text-foreground">
            {product.name}
          </span>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <ProductImagePanel product={product} />

            <Card className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-foreground">
                About this product
              </h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
                {product.description}
              </p>
            </Card>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <Card className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {product.category?.name && (
                  <Badge tone="primary">{product.category.name}</Badge>
                )}
                {product.unit && <Badge tone="neutral">{product.unit}</Badge>}
              </div>

              <div className="space-y-2">
                <h1 className="text-display-md text-foreground">
                  {product.name}
                </h1>
                <div className="flex items-center gap-2 text-sm">
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground tabular-nums">
                    <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
                    {Number(product.ratingAvg || 0).toFixed(1)}
                  </span>
                  <span className="text-muted tabular-nums">
                    ({product.ratingCount || 0}{" "}
                    {product.ratingCount === 1 ? "review" : "reviews"})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline gap-3 border-y border-border py-4">
                <span className="font-display text-4xl font-bold text-foreground tabular-nums">
                  {formatBDT(effectivePrice)}
                </span>
                {discounted && (
                  <>
                    <span className="text-lg text-muted line-through tabular-nums">
                      {formatBDT(product.price)}
                    </span>
                    <Badge tone="accent">-{discountPct}% OFF</Badge>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <span
                    className={cn(
                      "size-2.5 rounded-full",
                      !inStock
                        ? "bg-danger"
                        : isLowStock
                          ? "bg-accent"
                          : "bg-success"
                    )}
                    aria-hidden="true"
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
                      ? "Currently out of stock"
                      : isLowStock
                        ? `Low stock — only ${stock} left`
                        : `In stock (${stock} available)`}
                  </span>
                </span>
              </div>

              {inStock && (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="inline-flex items-center justify-between rounded-xl border border-border bg-elevated/60 p-1">
                    <button
                      type="button"
                      disabled={safeQty <= 1}
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface disabled:opacity-40"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="min-w-10 text-center text-sm font-bold tabular-nums">
                      {safeQty}
                    </span>
                    <button
                      type="button"
                      disabled={safeQty >= maxQty}
                      onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                      aria-label="Increase quantity"
                      className="inline-flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface disabled:opacity-40"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={adding}
                    success={added}
                    successLabel="Added to Cart"
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="size-4" aria-hidden="true" />
                    <span>
                      Add to Cart &middot; {formatBDT(effectivePrice * safeQty)}
                    </span>
                  </Button>
                </div>
              )}
            </Card>

            {product.store && (
              <Card className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <Store className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Fulfilled by Store
                      </p>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {product.store.name}
                      </h3>
                    </div>
                  </div>
                  <Link
                    href={`/shop?store=${encodeURIComponent(product.store.slug || product.store._id)}`}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Visit store
                  </Link>
                </div>

                <div className="space-y-1.5 border-t border-border pt-3 text-xs text-muted">
                  {product.store.address && (
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      <span>{product.store.address}</span>
                    </p>
                  )}
                  {product.store.contact?.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="size-3.5 shrink-0 text-primary" />
                      <span>{product.store.contact.phone}</span>
                    </p>
                  )}
                  {product.store.contact?.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="size-3.5 shrink-0 text-primary" />
                      <span>{product.store.contact.email}</span>
                    </p>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>

        <ProductReviews
          productId={String(product._id || id)}
          ratingAvg={product.ratingAvg}
          ratingCount={product.ratingCount}
        />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 px-4 py-3 shadow-lift backdrop-blur-lg lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
          <div>
            <p className="text-xs text-muted">{product.unit}</p>
            <p className="font-display text-xl font-bold text-foreground tabular-nums">
              {formatBDT(effectivePrice * safeQty)}
            </p>
          </div>
          <Button
            variant="primary"
            disabled={!inStock}
            loading={adding}
            success={added}
            successLabel="Added"
            onClick={handleAddToCart}
            className="min-w-44"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            <span>{inStock ? "Add to Cart" : "Out of Stock"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsPage({ params }) {
  const { id } = use(params);

  return (
    <Suspense fallback={<ProductDetailsSkeleton />}>
      <RequireAuth fallback={<ProductDetailsSkeleton />}>
        <ProductDetailsContent id={id} />
      </RequireAuth>
    </Suspense>
  );
}
