"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardList,
  Clock,
  Heart,
  ShoppingCart,
  Store,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/dashboard/StatCard";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import { StatCardSkeleton, TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { getMyOrders } from "@/services/orders.service";
import { ORDER_STATUS } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT, formatDate } from "@/lib/format";

export default function CustomerOverviewPage() {
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const ordersQuery = useQuery({
    queryKey: queryKeys.myOrders({ page: 1, limit: 5 }),
    queryFn: () => getMyOrders({ page: 1, limit: 5 }),
  });

  const orders = ordersQuery.data?.orders || [];
  const stats = ordersQuery.data?.meta?.stats || {
    totalOrders: 0,
    totalSpent: 0,
    deliveredOrders: 0,
    activeOrders: 0,
    statusBreakdown: [],
  };

  const breakdownMap = new Map(
    (stats.statusBreakdown || []).map((s) => [s.status, s.count])
  );
  const cancelledCount = breakdownMap.get(ORDER_STATUS.CANCELLED) || 0;
  const pendingCount = stats.activeOrders ?? breakdownMap.get(ORDER_STATUS.PENDING) ?? 0;

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Customer Hub"
        title="Welcome to Your Dashboard"
        description="Track active deliveries, review recent orders, and jump back into your basket."
        size="md"
        action={
          <Button href="/shop" variant="primary">
            <span>Shop Groceries</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
        }
      />

      {ordersQuery.isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      ) : ordersQuery.isError ? (
        <ErrorState
          title="Could not load your overview"
          message={ordersQuery.error?.message}
          onRetry={ordersQuery.refetch}
        />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total Orders"
              value={stats.totalOrders}
              icon={ClipboardList}
              tone="primary"
              helper={`Total spent: ${formatBDT(stats.totalSpent)}`}
            />
            <StatCard
              label="In Progress"
              value={pendingCount}
              icon={Clock}
              tone="accent"
              helper="Pending & active deliveries"
            />
            <StatCard
              label="Completed"
              value={stats.deliveredOrders}
              icon={CheckCircle2}
              tone="success"
              helper="Successfully delivered"
            />
            <StatCard
              label="Cancelled"
              value={cancelledCount}
              icon={Ban}
              tone="danger"
              helper="Cancelled orders"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Card hover className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <ShoppingCart className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    My Cart
                  </p>
                  <p className="font-display text-xl font-bold text-foreground tabular-nums">
                    {itemCount} {itemCount === 1 ? "item" : "items"} ready
                  </p>
                </div>
              </div>
              <Button href="/dashboard/customer/cart" variant="outline" size="sm">
                Open Cart
              </Button>
            </Card>

            <Card hover className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                  <Heart className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Saved Favourites
                  </p>
                  <p className="font-display text-xl font-bold text-foreground tabular-nums">
                    {wishlistCount} {wishlistCount === 1 ? "product" : "products"}
                  </p>
                </div>
              </div>
              <Button
                href="/dashboard/customer/wishlist"
                variant="outline"
                size="sm"
              >
                View Wishlist
              </Button>
            </Card>
          </div>

          <Card className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Recent Orders
                </h2>
                <p className="text-xs text-muted">
                  Your latest grocery orders and delivery statuses
                </p>
              </div>
              <Link
                href="/dashboard/customer/orders"
                className="text-sm font-semibold text-primary hover:underline"
              >
                View all orders &rarr;
              </Link>
            </div>

            {orders.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="No orders placed yet"
                description="Once you place an order, you can track every step right here."
                actionLabel="Start Shopping"
                actionHref="/shop"
              />
            ) : (
              <div className="divide-y divide-border">
                {orders.map((order) => (
                  <div
                    key={String(order._id)}
                    className="flex flex-col justify-between gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-foreground">
                          {order.orderNumber}
                        </span>
                        <StatusBadge status={order.orderStatus} />
                        <StatusBadge status={order.paymentStatus} />
                      </div>
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Store className="size-3.5" aria-hidden="true" />
                          {order.store?.name || "Store"}
                        </span>
                        <span>&middot;</span>
                        <span>{formatDate(order.createdAt)}</span>
                        <span>&middot;</span>
                        <span>{order.items?.length || 0} item(s)</span>
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="font-display text-lg font-bold text-foreground tabular-nums">
                        {formatBDT(order.total)}
                      </span>
                      <Button
                        href="/dashboard/customer/orders"
                        variant="ghost"
                        size="sm"
                      >
                        Track
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
