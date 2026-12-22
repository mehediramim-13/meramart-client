"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBasket,
  Store,
  Trash2,
  Truck,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StepIndicator from "@/components/checkout/StepIndicator";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useCart } from "@/hooks/useCart";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { formatBDT } from "@/lib/format";

export default function CustomerCartPage() {
  const motionSafe = useMotionSafe();
  const [listRef] = useAutoAnimate(motionSafe ? undefined : { duration: 0 });
  const [clearOpen, setClearOpen] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const {
    items,
    store,
    summary,
    isLoading,
    isError,
    error,
    refetch,
    updateQuantity,
    removeItem,
    clearAll,
    isClearing,
  } = useCart();

  async function handleQtyChange(productId, nextQty) {
    setBusyId(productId);
    try {
      await updateQuantity({ productId, quantity: nextQty });
    } finally {
      setBusyId(null);
    }
  }

  async function handleRemove(productId) {
    setBusyId(productId);
    try {
      await removeItem(productId);
    } finally {
      setBusyId(null);
    }
  }

  const threshold = summary.freeDeliveryThreshold || 1000;
  const remainingForFree = Math.max(0, threshold - summary.subtotal);
  const freePct = Math.min(100, Math.round((summary.subtotal / threshold) * 100));

  return (
    <div className="space-y-8">
      <StepIndicator current={1} />

      <SectionHeading
        eyebrow="Shopping Basket"
        title="My Cart"
        description={
          store?.name
            ? `Fulfilled by ${store.name}. Orders ship from one store at a time for peak freshness.`
            : "Review your fresh groceries before proceeding to checkout."
        }
        size="md"
        action={
          items.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setClearOpen(true)}
              className="text-danger hover:bg-danger/10"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              Clear Cart
            </Button>
          )
        }
      />

      {isLoading ? (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {[1, 2, 3].map((k) => (
              <Skeleton key={k} className="h-32 w-full rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-80 rounded-2xl lg:col-span-4" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Could not load your cart"
          message={error?.message}
          onRetry={refetch}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={ShoppingBasket}
          title="Your cart is empty"
          description="Discover fresh vegetables, fruits, dairy, and pantry staples from local stores."
          actionLabel="Browse Groceries"
          actionHref="/shop"
        />
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {store && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-primary-soft/55 px-4 py-3 text-sm">
                <div className="flex items-center gap-2.5 font-semibold text-primary">
                  <Store className="size-4 shrink-0" aria-hidden="true" />
                  <span>Store: {store.name}</span>
                </div>
                <span className="text-xs text-muted">
                  {summary.itemCount} total {summary.itemCount === 1 ? "unit" : "units"}
                </span>
              </div>
            )}

            <div ref={listRef} className="space-y-4">
              {items.map((entry) => {
                const p = entry.product;
                const pid = String(p._id);
                const busy = busyId === pid;
                const hasDisc =
                  typeof p.discountPrice === "number" && p.discountPrice < p.price;

                return (
                  <Card
                    key={pid}
                    className="flex flex-col gap-4 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/products/${pid}`}
                      className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-border bg-elevated sm:size-24 sm:aspect-square"
                    >
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 96px"
                        unoptimized
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          href={`/products/${pid}`}
                          className="font-display text-lg font-semibold leading-snug text-foreground hover:text-primary"
                        >
                          {p.name}
                        </Link>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleRemove(pid)}
                          aria-label={`Remove ${p.name}`}
                          className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-danger/10 hover:text-danger disabled:opacity-40"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                        <span className="rounded-md bg-elevated px-2 py-0.5 font-medium text-foreground">
                          {p.unit}
                        </span>
                        {store?.name && <span>{store.name}</span>}
                        {entry.exceedsStock && (
                          <span className="font-semibold text-danger">
                            Only {p.stock} left in stock
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="inline-flex items-center rounded-xl border border-border bg-elevated/60 p-0.5">
                          <button
                            type="button"
                            disabled={busy || entry.quantity <= 1}
                            onClick={() =>
                              handleQtyChange(pid, Math.max(1, entry.quantity - 1))
                            }
                            aria-label={`Decrease quantity of ${p.name}`}
                            className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface disabled:opacity-40"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="min-w-9 text-center text-sm font-bold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={busy || entry.quantity >= p.stock}
                            onClick={() => handleQtyChange(pid, entry.quantity + 1)}
                            aria-label={`Increase quantity of ${p.name}`}
                            className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface disabled:opacity-40"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-display text-lg font-bold text-foreground tabular-nums">
                            {formatBDT(entry.lineTotal)}
                          </p>
                          <p className="text-xs text-muted tabular-nums">
                            {formatBDT(p.effectivePrice)} each
                            {hasDisc && (
                              <span className="ml-1.5 line-through">
                                {formatBDT(p.price)}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <Card className="space-y-5">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Order Summary
              </h2>

              <div className="space-y-2 rounded-xl border border-border bg-elevated/60 p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <Truck className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {remainingForFree === 0 ? (
                    <span className="font-semibold text-success">
                      You unlocked Free Delivery!
                    </span>
                  ) : (
                    <span>
                      Add{" "}
                      <strong className="tabular-nums">
                        {formatBDT(remainingForFree)}
                      </strong>{" "}
                      more for free delivery
                    </span>
                  )}
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                    style={{ width: `${freePct}%` }}
                  />
                </div>
              </div>

              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between text-muted">
                  <dt>Total quantity</dt>
                  <dd className="font-semibold text-foreground tabular-nums">
                    {summary.itemCount}
                  </dd>
                </div>
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="font-semibold text-foreground tabular-nums">
                    {formatBDT(summary.subtotal)}
                  </dd>
                </div>
                {summary.productDiscount > 0 && (
                  <div className="flex justify-between text-success">
                    <dt>Discount savings</dt>
                    <dd className="font-semibold tabular-nums">
                      -{formatBDT(summary.productDiscount)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <dt>Estimated delivery</dt>
                  <dd className="font-semibold text-foreground tabular-nums">
                    {summary.deliveryCharge === 0 ? (
                      <span className="text-success">Free</span>
                    ) : (
                      formatBDT(summary.deliveryCharge)
                    )}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-border pt-3">
                  <dt className="font-display text-base font-bold text-foreground">
                    Total
                  </dt>
                  <dd className="font-display text-2xl font-bold text-primary tabular-nums">
                    {formatBDT(summary.total)}
                  </dd>
                </div>
              </dl>

              <Button href="/checkout" variant="primary" size="lg" fullWidth>
                <span>Proceed to Checkout</span>
                <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
              </Button>
            </Card>
          </aside>
        </div>
      )}

      <ConfirmDialog
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        onConfirm={async () => {
          await clearAll();
          setClearOpen(false);
        }}
        loading={isClearing}
        title="Clear your entire cart?"
        description="All items currently in your basket will be removed."
        confirmLabel="Clear Cart"
      />
    </div>
  );
}
