"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Ban,
  ChevronDown,
  ClipboardList,
  CreditCard,
  MapPin,
  Store,
} from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import OrderTimeline from "@/components/orders/OrderTimeline";
import { cancelOrder, getMyOrders } from "@/services/orders.service";
import {
  ALL_ORDER_STATUSES,
  CUSTOMER_CANCELLABLE_STATUSES,
} from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/cn";

export default function CustomerOrdersPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  const params = {
    status: statusFilter || undefined,
    page,
    limit: 8,
  };

  const ordersQuery = useQuery({
    queryKey: queryKeys.myOrders(params),
    queryFn: () => getMyOrders(params),
  });

  const cancelMutation = useMutation({
    mutationFn: (id) => cancelOrder({ id, reason: "Cancelled by customer" }),
    onSuccess: () => {
      toast.success("Order cancelled");
      setCancelTarget(null);
      queryClient.invalidateQueries({ queryKey: queryKeys.customerOverview });
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not cancel order");
    },
  });

  const orders = ordersQuery.data?.orders || [];
  const meta = ordersQuery.data?.meta || { page: 1, totalPages: 1 };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Order History"
        title="My Orders"
        description="Track live store preparation, delivery milestones, and manage eligible cancellations."
        size="md"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setStatusFilter("");
            setPage(1);
          }}
          className={cn(
            "min-h-10 rounded-full border px-4 text-xs font-semibold transition-colors",
            !statusFilter
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-surface text-foreground hover:bg-elevated"
          )}
        >
          All Orders
        </button>
        {ALL_ORDER_STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => {
              setStatusFilter(st);
              setPage(1);
            }}
            className={cn(
              "min-h-10 rounded-full border px-4 text-xs font-semibold transition-colors",
              statusFilter === st
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-foreground hover:bg-elevated"
            )}
          >
            {st}
          </button>
        ))}
      </div>

      {ordersQuery.isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((k) => (
            <Skeleton key={k} className="h-44 w-full rounded-2xl" />
          ))}
        </div>
      ) : ordersQuery.isError ? (
        <ErrorState
          title="Could not load your orders"
          message={ordersQuery.error?.message}
          onRetry={ordersQuery.refetch}
        />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={
            statusFilter
              ? `No ${statusFilter.toLowerCase()} orders`
              : "You haven't placed any orders yet"
          }
          description="Explore fresh local groceries and place your first MeraMart order."
          actionLabel={statusFilter ? "Show All Orders" : "Browse Shop"}
          onAction={statusFilter ? () => setStatusFilter("") : undefined}
          actionHref={statusFilter ? undefined : "/shop"}
        />
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const id = String(order._id);
            const open = expandedId === id;
            const canCancel = CUSTOMER_CANCELLABLE_STATUSES.includes(
              order.orderStatus
            );

            return (
              <Card
                key={id}
                className={cn(
                  "space-y-5 transition-colors",
                  order.orderStatus === "Cancelled" &&
                    "border-danger/30 bg-surface/75"
                )}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-base font-bold text-foreground">
                        {order.orderNumber}
                      </span>
                      <StatusBadge status={order.orderStatus} />
                      <StatusBadge status={order.paymentStatus} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1 font-medium text-foreground">
                        <Store className="size-3.5 text-primary" aria-hidden="true" />
                        {order.store?.name || "Store"}
                      </span>
                      <span>&middot;</span>
                      <span>{formatDateTime(order.createdAt)}</span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <CreditCard className="size-3.5" aria-hidden="true" />
                        {order.paymentMethod}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-muted">Total</p>
                      <p className="font-display text-xl font-bold text-primary tabular-nums">
                        {formatBDT(order.total)}
                      </p>
                    </div>
                    {canCancel && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCancelTarget(order)}
                        className="border-danger/40 text-danger hover:border-danger hover:bg-danger/10 hover:text-danger"
                      >
                        <Ban className="size-3.5" aria-hidden="true" />
                        Cancel
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setExpandedId(open ? null : id)}
                    >
                      <span>{open ? "Hide" : "Details"}</span>
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-200",
                          open && "rotate-180"
                        )}
                      />
                    </Button>
                  </div>
                </div>

                <OrderTimeline
                  status={order.orderStatus}
                  timeline={order.timeline}
                />

                {open && (
                  <div className="space-y-4 border-t border-border pt-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Items ({order.items?.length || 0})
                        </p>
                        <ul className="divide-y divide-border rounded-xl border border-border bg-elevated/40 px-3">
                          {(order.items || []).map((item, idx) => (
                            <li
                              key={`${item.product}-${idx}`}
                              className="flex items-center gap-3 py-2.5 text-sm"
                            >
                              {item.image && (
                                <div className="relative size-11 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="44px"
                                    unoptimized
                                    className="object-cover"
                                  />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <Link
                                  href={`/products/${item.product}`}
                                  className="block truncate font-semibold text-foreground hover:text-primary"
                                >
                                  {item.name}
                                </Link>
                                <p className="text-xs text-muted tabular-nums">
                                  {item.quantity} &times;{" "}
                                  {formatBDT(item.effectivePrice)} ({item.unit})
                                </p>
                              </div>
                              <span className="font-semibold text-foreground tabular-nums">
                                {formatBDT(item.lineTotal)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 rounded-xl border border-border bg-elevated/40 p-4 text-sm">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Delivery &amp; Breakdown
                        </p>
                        {order.deliveryInfo && (
                          <div className="flex items-start gap-2 text-xs text-muted">
                            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                            <div>
                              <p className="font-semibold text-foreground">
                                {order.deliveryInfo.fullName} &middot;{" "}
                                {order.deliveryInfo.phone}
                              </p>
                              <p>
                                {order.deliveryInfo.address}
                                {order.deliveryInfo.area
                                  ? `, ${order.deliveryInfo.area}`
                                  : ""}
                                {order.deliveryInfo.city
                                  ? `, ${order.deliveryInfo.city}`
                                  : ""}
                              </p>
                            </div>
                          </div>
                        )}
                        <dl className="space-y-1.5 border-t border-border pt-3 text-xs">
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
                                {order.coupon?.code
                                  ? ` (${order.coupon.code})`
                                  : ""}
                              </dt>
                              <dd className="font-semibold tabular-nums">
                                -{formatBDT(order.discount)}
                              </dd>
                            </div>
                          )}
                          <div className="flex justify-between text-muted">
                            <dt>Delivery</dt>
                            <dd className="font-semibold text-foreground tabular-nums">
                              {order.deliveryCharge === 0
                                ? "Free"
                                : formatBDT(order.deliveryCharge)}
                            </dd>
                          </div>
                          <div className="flex justify-between border-t border-border pt-2 text-sm font-bold text-foreground">
                            <dt>Final Total</dt>
                            <dd className="text-primary tabular-nums">
                              {formatBDT(order.total)}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}

          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => {
          if (!cancelTarget) return;
          cancelMutation.mutate(String(cancelTarget._id));
        }}
        loading={cancelMutation.isPending}
        title={`Cancel order ${cancelTarget?.orderNumber || ""}?`}
        description="Cancelling restores product stock immediately. Paid Stripe orders will be refunded automatically."
        confirmLabel="Cancel Order"
      />
    </div>
  );
}
