"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  Phone,
  ShoppingBasket,
  Store,
  Tag,
  Ticket,
  User,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import RequireAuth from "@/components/auth/RequireAuth";
import StepIndicator from "@/components/checkout/StepIndicator";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/hooks/useCart";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { PAYMENT_METHOD, ROLES } from "@/lib/constants";
import { deliverySchema } from "@/lib/validators";
import { formatBDT } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import { validateCoupon } from "@/services/coupons.service";
import { createOrder } from "@/services/orders.service";
import { createCheckoutSession } from "@/services/payments.service";
import { cn } from "@/lib/cn";

function CheckoutContent() {
  const { data: session } = useSession();
  const user = session?.user;
  const queryClient = useQueryClient();
  const motionSafe = useMotionSafe();

  const { items, store, summary, isLoading, isError, error, refetch } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(deliverySchema),
    defaultValues: {
      fullName: user?.name || "",
      phone: user?.phone || "",
      address: user?.address || "",
      city: "Dhaka",
      area: "",
      notes: "",
      paymentMethod: PAYMENT_METHOD.COD,
    },
  });

  useEffect(() => {
    if (!user) return;
    if (!getValues("fullName") && user.name) setValue("fullName", user.name);
    if (!getValues("phone") && user.phone) setValue("phone", user.phone);
    if (!getValues("address") && user.address) setValue("address", user.address);
  }, [user, getValues, setValue]);

  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  const couponMutation = useMutation({
    mutationFn: (code) => validateCoupon({ code }),
    onSuccess: (data) => {
      setAppliedCoupon(data);
      toast.success(`Coupon ${data.coupon?.code} applied!`);
    },
    onError: (err) => {
      setAppliedCoupon(null);
      toast.error(err?.message || "Invalid coupon code");
    },
  });

  function handleApplyCoupon(e) {
    e.preventDefault();
    const cleaned = couponCode.trim().toUpperCase();
    if (!cleaned) return;
    couponMutation.mutate(cleaned);
  }

  async function onSubmit(values) {
    try {
      const order = await createOrder({
        deliveryInfo: {
          fullName: values.fullName,
          phone: values.phone,
          address: values.address,
          city: values.city || "Dhaka",
          area: values.area || "",
          notes: values.notes || "",
        },
        paymentMethod: values.paymentMethod,
        couponCode: appliedCoupon?.coupon?.code || null,
      });

      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      queryClient.invalidateQueries({ queryKey: queryKeys.customerOverview });
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });

      if (values.paymentMethod === PAYMENT_METHOD.STRIPE) {
        const checkout = await createCheckoutSession(order._id);
        if (!checkout?.url) {
          throw new Error("Could not initiate Stripe Checkout session");
        }
        window.location.assign(checkout.url);
        return;
      }

      setConfirmedOrder(order);
      toast.success("Order placed successfully!");
      if (motionSafe) {
        const confetti = (await import("canvas-confetti")).default;
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 },
          colors: ["#14532d", "#f97316", "#6ccf8e"],
        });
      }
    } catch (err) {
      toast.error(err?.message || "Could not place order. Please try again.");
    }
  }

  if (confirmedOrder) {
    return (
      <div className="container-page py-12">
        <StepIndicator current={3} className="mb-10" />
        <Card className="mx-auto max-w-2xl space-y-6 p-8 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-primary-soft text-success">
            <CheckCircle2 className="size-9" aria-hidden="true" />
          </span>
          <div className="space-y-2">
            <Badge tone="success">Cash on Delivery Confirmed</Badge>
            <h1 className="text-display-md text-foreground">
              Thank you for your order!
            </h1>
            <p className="text-sm text-muted">
              Your order{" "}
              <strong className="font-mono text-foreground">
                {confirmedOrder.orderNumber}
              </strong>{" "}
              has been sent to{" "}
              <strong className="text-foreground">
                {confirmedOrder.store?.name || "the store"}
              </strong>
              .
            </p>
          </div>

          <div className="grid gap-3 rounded-2xl border border-border bg-elevated/60 p-4 text-left text-sm sm:grid-cols-3">
            <div>
              <p className="text-xs text-muted">Total Payable</p>
              <p className="font-display text-lg font-bold text-foreground tabular-nums">
                {formatBDT(confirmedOrder.total)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Payment Method</p>
              <p className="font-semibold text-foreground">Cash on Delivery</p>
            </div>
            <div>
              <p className="text-xs text-muted">Status</p>
              <p className="font-semibold text-primary">
                {confirmedOrder.orderStatus}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button href="/dashboard/customer/orders" variant="primary" size="lg">
              Track My Order
              <ArrowRight className="arrow-nudge size-4" />
            </Button>
            <Button href="/shop" variant="outline" size="lg">
              Continue Shopping
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container-page space-y-8 py-12">
        <Skeleton className="mx-auto h-10 w-80" />
        <div className="grid gap-8 lg:grid-cols-12">
          <Skeleton className="h-[480px] rounded-2xl lg:col-span-7" />
          <Skeleton className="h-[420px] rounded-2xl lg:col-span-5" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container-page py-14">
        <ErrorState
          title="Could not load checkout"
          message={error?.message}
          onRetry={refetch}
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-page py-14">
        <EmptyState
          icon={ShoppingBasket}
          title="Your basket is empty"
          description="Add fresh groceries from a neighbourhood store before checking out."
          actionLabel="Browse Shop"
          actionHref="/shop"
        />
      </div>
    );
  }

  const displaySubtotal = summary.subtotal;
  const displayProductDiscount = summary.productDiscount;
  const displayCouponDiscount = appliedCoupon?.discountAmount || 0;
  const displayDelivery =
    appliedCoupon !== null
      ? appliedCoupon.deliveryCharge
      : summary.deliveryCharge;
  const displayTotal =
    appliedCoupon !== null ? appliedCoupon.estimatedTotal : summary.total;

  return (
    <div className="container-page space-y-8 py-10 sm:py-12">
      <StepIndicator current={2} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-display-md text-foreground">Checkout</h1>
          {store?.name && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <Store className="size-4 text-primary" aria-hidden="true" />
              Ordering from{" "}
              <strong className="text-foreground">{store.name}</strong>
            </p>
          )}
        </div>
        <Link
          href="/dashboard/customer/cart"
          className="text-sm font-semibold text-primary hover:underline"
        >
          &larr; Edit Cart
        </Link>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <form
          id="checkout-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 lg:col-span-7"
        >
          <Card className="space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Delivery Details
              </h2>
              <p className="text-xs text-muted">
                All required fields are used by your neighbourhood store for delivery.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Customer name"
                icon={User}
                placeholder="Full name"
                required
                error={errors.fullName?.message}
                {...register("fullName")}
              />
              <Input
                label="Contact number"
                icon={Phone}
                placeholder="+880 1XXX-XXXXXX"
                required
                error={errors.phone?.message}
                {...register("phone")}
              />
            </div>

            <Input
              label="Delivery address"
              icon={MapPin}
              placeholder="House, Road, Block / Apartment"
              required
              error={errors.address?.message}
              {...register("address")}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="City"
                placeholder="Dhaka"
                error={errors.city?.message}
                {...register("city")}
              />
              <Input
                label="Area / Neighbourhood (optional)"
                placeholder="e.g. Dhanmondi, Banani, Uttara"
                error={errors.area?.message}
                {...register("area")}
              />
            </div>

            <Textarea
              label="Delivery notes (optional)"
              rows={2}
              placeholder="Gate instructions, call on arrival..."
              error={errors.notes?.message}
              {...register("notes")}
            />
          </Card>

          <Card className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Payment Method
              </h2>
              <p className="text-xs text-muted">
                Choose how you would like to pay for your groceries.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  value: PAYMENT_METHOD.COD,
                  title: "Cash on Delivery",
                  subtitle: "Pay in cash when your order arrives at your door.",
                  icon: Banknote,
                },
                {
                  value: PAYMENT_METHOD.STRIPE,
                  title: "Stripe Checkout",
                  subtitle: "Pay securely online with card via Stripe (BDT).",
                  icon: CreditCard,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setValue("paymentMethod", opt.value, {
                        shouldValidate: true,
                      })
                    }
                    className={cn(
                      "flex flex-col items-start gap-2.5 rounded-2xl border-2 p-4 text-left transition-all",
                      active
                        ? "border-primary bg-primary-soft/60 shadow-soft"
                        : "border-border bg-surface hover:border-border-strong hover:bg-elevated/40"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-elevated text-muted"
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {opt.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {opt.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </form>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
          <Card className="space-y-5">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Order Summary
            </h2>

            <ul className="max-h-64 divide-y divide-border overflow-y-auto pr-1">
              {items.map((entry) => (
                <li
                  key={String(entry.product._id)}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-elevated">
                    <Image
                      src={entry.product.image}
                      alt={entry.product.name}
                      fill
                      sizes="56px"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {entry.product.name}
                    </p>
                    <p className="text-xs text-muted tabular-nums">
                      {entry.quantity} &times;{" "}
                      {formatBDT(entry.product.effectivePrice)} ({entry.product.unit})
                    </p>
                  </div>
                  <p className="text-sm font-bold text-foreground tabular-nums">
                    {formatBDT(entry.lineTotal)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="border-t border-border pt-4">
              {appliedCoupon ? (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-success/30 bg-primary-soft/60 px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-primary">
                    <Ticket className="size-4 shrink-0" />
                    <span>
                      {appliedCoupon.coupon?.code} applied (-
                      {formatBDT(appliedCoupon.discountAmount)})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedCoupon(null);
                      setCouponCode("");
                    }}
                    aria-label="Remove coupon"
                    className="inline-flex size-7 items-center justify-center rounded-lg text-primary hover:bg-primary/15"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <Input
                    icon={Tag}
                    placeholder="Have a promo code?"
                    aria-label="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    variant="outline"
                    loading={couponMutation.isPending}
                    disabled={!couponCode.trim()}
                  >
                    Apply
                  </Button>
                </form>
              )}
            </div>

            <dl className="space-y-2.5 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-muted">
                <dt>Subtotal ({summary.itemCount} items)</dt>
                <dd className="font-semibold text-foreground tabular-nums">
                  {formatBDT(displaySubtotal)}
                </dd>
              </div>
              {displayProductDiscount > 0 && (
                <div className="flex justify-between text-success">
                  <dt>Store product savings</dt>
                  <dd className="font-semibold tabular-nums">
                    -{formatBDT(displayProductDiscount)}
                  </dd>
                </div>
              )}
              {displayCouponDiscount > 0 && (
                <div className="flex justify-between text-success">
                  <dt>Coupon ({appliedCoupon?.coupon?.code})</dt>
                  <dd className="font-semibold tabular-nums">
                    -{formatBDT(displayCouponDiscount)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <dt>Delivery charge</dt>
                <dd className="font-semibold text-foreground tabular-nums">
                  {displayDelivery === 0 ? (
                    <span className="text-success">Free</span>
                  ) : (
                    formatBDT(displayDelivery)
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-3">
                <dt className="font-display text-base font-bold text-foreground">
                  Total
                </dt>
                <dd className="font-display text-2xl font-bold text-primary tabular-nums">
                  {formatBDT(displayTotal)}
                </dd>
              </div>
            </dl>

            <Button
              type="submit"
              form="checkout-form"
              variant={
                paymentMethod === PAYMENT_METHOD.STRIPE ? "accent" : "primary"
              }
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              <span>
                {paymentMethod === PAYMENT_METHOD.STRIPE
                  ? `Pay ${formatBDT(displayTotal)} with Stripe`
                  : `Place Order (${formatBDT(displayTotal)})`}
              </span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          </Card>
        </aside>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <RequireAuth allowedRoles={[ROLES.CUSTOMER]}>
        <CheckoutContent />
      </RequireAuth>
    </Suspense>
  );
}
