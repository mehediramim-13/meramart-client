"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardList,
  Clock,
  Heart,
  ShoppingCart,
  Store,
  Wallet,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/dashboard/StatCard";
import ChartCard, { ChartTooltip } from "@/components/dashboard/ChartCard";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import Skeleton, { StatCardSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { getCustomerOverview } from "@/services/users.service";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT, formatDate } from "@/lib/format";

export default function CustomerOverviewPage() {
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const overviewQuery = useQuery({
    queryKey: queryKeys.customerOverview,
    queryFn: getCustomerOverview,
  });

  if (overviewQuery.isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <Skeleton className="h-72 rounded-2xl lg:col-span-5" />
          <Skeleton className="h-72 rounded-2xl lg:col-span-7" />
        </div>
      </div>
    );
  }

  if (overviewQuery.isError || !overviewQuery.data) {
    return (
      <ErrorState
        title="Could not load your overview"
        message={overviewQuery.error?.message}
        onRetry={overviewQuery.refetch}
      />
    );
  }

  const overview = overviewQuery.data;
  const statusBreakdown = overview.statusBreakdown || [];
  const recentOrders = overview.recentOrders || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Customer Hub"
        title="Welcome to Your Dashboard"
        description="Track live deliveries, review spending analytics, and jump back into your basket."
        size="md"
        action={
          <Button href="/shop" variant="primary">
            <span>Shop Groceries</span>
            <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Total Orders"
          value={overview.totalOrders}
          icon={ClipboardList}
          tone="primary"
          helper={`${overview.activeOrders} active`}
        />
        <StatCard
          label="Pending Orders"
          value={overview.pendingOrders}
          icon={Clock}
          tone="accent"
          helper="Awaiting confirmation"
        />
        <StatCard
          label="Completed Orders"
          value={overview.completedOrders}
          icon={CheckCircle2}
          tone="success"
          helper="Successfully delivered"
        />
        <StatCard
          label="Cancelled Orders"
          value={overview.cancelledOrders}
          icon={Ban}
          tone="danger"
          helper="Cancelled orders"
        />
        <StatCard
          label="Total Spent"
          value={overview.totalSpent}
          prefix="৳"
          icon={Wallet}
          tone="info"
          helper="Verified paid orders"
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

      <div className="grid gap-6 lg:grid-cols-12">
        <ChartCard
          title="Order Status Breakdown"
          description="Your orders grouped by current stage"
          className="lg:col-span-5"
        >
          {statusBreakdown.length === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">
              Your order status distribution will appear here after your first order.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={statusBreakdown}
                  layout="vertical"
                  margin={{ top: 6, right: 16, left: 10, bottom: 6 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fill: "var(--muted)", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="status"
                    width={118}
                    tick={{ fill: "var(--muted)", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar
                    dataKey="count"
                    name="Orders"
                    fill="var(--chart-1)"
                    radius={[0, 8, 8, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

        <Card className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Recent Orders
              </h2>
              <p className="text-xs text-muted">
                Your latest grocery orders with live status
              </p>
            </div>
            <Link
              href="/dashboard/customer/orders"
              className="text-sm font-semibold text-primary hover:underline"
            >
              View all orders &rarr;
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="No orders placed yet"
              description="Once you place an order, you can track every step right here."
              actionLabel="Start Shopping"
              actionHref="/shop"
            />
          ) : (
            <>
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted">
                    <tr>
                      <th className="pb-3 pr-3">Order</th>
                      <th className="pb-3 px-3">Store</th>
                      <th className="pb-3 px-3">Items</th>
                      <th className="pb-3 px-3">Total</th>
                      <th className="pb-3 px-3">Status</th>
                      <th className="pb-3 pl-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentOrders.map((order) => (
                      <tr key={String(order._id)}>
                        <td className="py-3.5 pr-3">
                          <Link
                            href={`/orders/${order._id}`}
                            className="font-mono text-xs font-bold text-foreground hover:text-primary hover:underline"
                          >
                            {order.orderNumber}
                          </Link>
                          <p className="text-[11px] text-muted">
                            {formatDate(order.createdAt)}
                          </p>
                        </td>
                        <td className="py-3.5 px-3 text-xs font-medium text-foreground">
                          {order.store?.name || "Store"}
                        </td>
                        <td className="py-3.5 px-3 text-xs text-muted tabular-nums">
                          {order.itemCount}
                        </td>
                        <td className="py-3.5 px-3 font-bold text-foreground tabular-nums">
                          {formatBDT(order.total)}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex flex-wrap gap-1.5">
                            <StatusBadge status={order.orderStatus} />
                            <StatusBadge status={order.paymentStatus} />
                          </div>
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <Button
                            href={`/orders/${order._id}`}
                            variant="ghost"
                            size="sm"
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-border sm:hidden">
                {recentOrders.map((order) => (
                  <div
                    key={String(order._id)}
                    className="space-y-2 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/orders/${order._id}`}
                        className="font-mono text-sm font-bold text-foreground hover:text-primary"
                      >
                        {order.orderNumber}
                      </Link>
                      <span className="font-display text-base font-bold text-primary tabular-nums">
                        {formatBDT(order.total)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <StatusBadge status={order.orderStatus} />
                      <StatusBadge status={order.paymentStatus} />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Store className="size-3.5" aria-hidden="true" />
                        {order.store?.name || "Store"} &middot; {order.itemCount}{" "}
                        item(s)
                      </span>
                      <Link
                        href={`/orders/${order._id}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        Details &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
