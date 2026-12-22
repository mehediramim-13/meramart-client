"use client";

import { Suspense, use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  Ban,
  CreditCard,
  MapPin,
  Store,
} from "lucide-react";
import toast from "react-hot-toast";
import RequireAuth from "@/components/auth/RequireAuth";
import OrderTimeline from "@/components/orders/OrderTimeline";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import { useSession } from "@/lib/auth-client";
import {
  CUSTOMER_CANCELLABLE_STATUSES,
  getRoleDashboardPath,
  ROLES,
} from "@/lib/constants";
import { formatBDT, formatDateTime } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import { cancelOrder, getOrderById } from "@/services/orders.service";

function OrderDetailsSkeleton() {
  return (
    <div className="container-page space-y-6 py-10">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-28 w-full rounded-2xl" />
      <div className="grid gap-6 lg:grid-cols-12">
        <Skeleton className="h-72 rounded-2xl lg:col-span-7" />
        <Skeleton className="h-72 rounded-2xl lg:col-span-5" />
      </div>
    </div>
  );
}

function OrderDetailsContent({ id }) {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [cancelOpen, setCancelOpen] = useState(false);

  const orderQuery = useQuery({
    queryKey: queryKeys.order(id),
    queryFn: () => getOrderById(id),
    enabled: Boolean(id),
  });

  const cancelMutation = useMutation({
    mutationFn: () => cancelOrder({ id, reason: "Cancelled by customer" }),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.order(id), updated);
      queryClient.invalidateQueries({ queryKey: queryKeys.customerOverview });
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });
      toast.success("Order cancelled");
      setCancelOpen(false);
    },
    onError: (err) => {
      toast.error(err?.message || "Could not cancel order");
    },
  });

  if (orderQuery.isLoading) {
    return <OrderDetailsSkeleton />;
  }

  if (orderQuery.isError || !orderQuery.data) {
    return (
      <div className="container-page py-16">
        <ErrorState
          title="Could not load order details"
          message={orderQuery.error?.message}
          onRetry={orderQuery.refetch}
          actionLabel="Back to Dashboard"
          actionHref={getRoleDashboardPath(session?.user?.role)}
        />
      </div>
    );
  }

  const order = orderQuery.data;
  const backHref =
    session?.user?.role === ROLES.CUSTOMER
      ? "/dashboard/customer/orders"
      : session?.user?.role === ROLES.MANAGER
        ? "/dashboard/manager/orders"
        : "/dashboard/admin";
  const canCancel =
    session?.user?.role === ROLES.CUSTOMER &&
    CUSTOMER_CANCELLABLE_STATUSES.includes(order.orderStatus);

  return (
    <div className="container-page space-y-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Orders
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-mono text-2xl font-bold text-foreground sm:text-3xl">
              {order.orderNumber}
            </h1>
            <StatusBadge status={order.orderStatus} />
            <StatusBadge status={order.paymentStatus} />
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <Store className="size-3.5 text-primary" aria-hidden="true" />
              {order.store?.name || "Store"}
            </span>
            <span>&middot;</span>
            <span>Placed {formatDateTime(order.createdAt)}</span>
            <span>&middot;</span>
            <span className="inline-flex items-center gap-1">
              <CreditCard className="size-3.5" aria-hidden="true" />
              {order.paymentMethod}
            </span>
          </p>
        </div>

        {canCancel && (
          <Button
            variant="outline"
            onClick={() => setCancelOpen(true)}
            className="border-danger/40 text-danger hover:border-danger hover:bg-danger/10 hover:text-danger"
          >
            <Ban className="size-4" aria-hidden="true" />
            Cancel Order
          </Button>
        )}
      </div>

      <Card className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Order Tracking
        </h2>
        <OrderTimeline status={order.orderStatus} timeline={order.timeline} />
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-lg font-semibold text-foreground">
            Items ({order.items?.length || 0})
          </h2>
          <ul className="divide-y divide-border">
            {(order.items || []).map((item, idx) => (
              <li
                key={`${item.product}-${idx}`}
                className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                {item.image && (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-elevated">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.product}`}
                    className="font-display text-base font-semibold text-foreground hover:text-primary"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted tabular-nums">
                    {item.quantity} &times; {formatBDT(item.effectivePrice)} (
                    {item.unit})
                  </p>
                </div>
                <span className="font-bold text-foreground tabular-nums">
                  {formatBDT(item.lineTotal)}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-5 lg:col-span-5">
          {order.deliveryInfo && (
            <Card className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Delivery Information
              </h2>
              <div className="flex items-start gap-2.5 text-sm text-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">
                    {order.deliveryInfo.fullName}
                  </p>
                  <p>{order.deliveryInfo.phone}</p>
                  <p>
                    {order.deliveryInfo.address}
                    {order.deliveryInfo.area ? `, ${order.deliveryInfo.area}` : ""}
                    {order.deliveryInfo.city ? `, ${order.deliveryInfo.city}` : ""}
                  </p>
                  {order.deliveryInfo.notes && (
                    <p className="text-xs italic">
                      Note: {order.deliveryInfo.notes}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          )}

          <Card className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Payment Summary
            </h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="font-semibold text-foreground tabular-nums">
                  {formatBDT(order.subtotal)}
                </dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-success">
                  <dt>
                    Discount
                    {order.coupon?.code ? ` (${order.coupon.code})` : ""}
                  </dt>
                  <dd className="font-semibold tabular-nums">
                    -{formatBDT(order.discount)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <dt>Delivery charge</dt>
                <dd className="font-semibold text-foreground tabular-nums">
                  {order.deliveryCharge === 0 ? (
                    <span className="text-success">Free</span>
                  ) : (
                    formatBDT(order.deliveryCharge)
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-3">
                <dt className="font-display text-base font-bold text-foreground">
                  Final Total
                </dt>
                <dd className="font-display text-2xl font-bold text-primary tabular-nums">
                  {formatBDT(order.total)}
                </dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={() => cancelMutation.mutate()}
        loading={cancelMutation.isPending}
        title={`Cancel order ${order.orderNumber}?`}
        description="Cancelling restores product stock immediately. Paid Stripe orders will be refunded automatically."
        confirmLabel="Cancel Order"
      />
    </div>
  );
}

export default function OrderDetailsPage({ params }) {
  const { id } = use(params);

  return (
    <Suspense fallback={<OrderDetailsSkeleton />}>
      <RequireAuth fallback={<OrderDetailsSkeleton />}>
        <OrderDetailsContent id={id} />
      </RequireAuth>
    </Suspense>
  );
}
