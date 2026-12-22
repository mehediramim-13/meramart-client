"use client";

import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  Ban,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Clock,
  PackageCheck,
  PlusCircle,
  Store,
  Wallet,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/dashboard/StatCard";
import ChartCard, { ChartTooltip } from "@/components/dashboard/ChartCard";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import { StatCardSkeleton } from "@/components/ui/Skeleton";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { getManagerOverview } from "@/services/manager.service";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT } from "@/lib/format";

export default function ManagerOverviewPage() {
  const overviewQuery = useQuery({
    queryKey: queryKeys.managerOverview,
    queryFn: getManagerOverview,
  });

  if (overviewQuery.isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <Skeleton className="h-80 rounded-2xl lg:col-span-7" />
          <Skeleton className="h-80 rounded-2xl lg:col-span-5" />
        </div>
      </div>
    );
  }

  if (overviewQuery.isError) {
    const isUnassigned = overviewQuery.error?.status === 403;
    return (
      <EmptyState
        icon={Store}
        title={isUnassigned ? "Store assignment pending" : "Could not load store overview"}
        description={
          overviewQuery.error?.message ||
          "Please contact an administrator to assign your store."
        }
        actionLabel={isUnassigned ? "View My Profile" : "Retry"}
        actionHref={isUnassigned ? "/dashboard/profile" : undefined}
        onAction={isUnassigned ? undefined : overviewQuery.refetch}
      />
    );
  }

  const data = overviewQuery.data;
  const store = data?.store;
  const products = data?.products || {};
  const orders = data?.orders || {};
  const revenue = data?.revenue || {};
  const salesOverTime = data?.salesOverTime || [];
  const statusBreakdown = orders.statusBreakdown || [];
  const lowStockAlerts = data?.lowStockAlerts || [];
  const topProducts = data?.topProducts || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow={store?.name || "Store Manager"}
        title="Store Overview"
        description={
          store?.address
            ? `${store.name} · ${store.address}`
            : "Live inventory health, order flow, and paid sales performance."
        }
        size="md"
        action={
          <Button href="/dashboard/manager/add-product" variant="primary">
            <PlusCircle className="size-4" aria-hidden="true" />
            Add Product
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Products"
          value={products.totalProducts}
          icon={Boxes}
          tone="primary"
          helper={`${products.activeProducts || 0} active`}
        />
        <StatCard
          label="Available In Stock"
          value={products.inStockProducts}
          icon={PackageCheck}
          tone="success"
          helper="Ready for customers"
        />
        <StatCard
          label="Low Stock (≤5)"
          value={products.lowStockProducts}
          icon={AlertTriangle}
          tone="accent"
          helper="Needs restock soon"
        />
        <StatCard
          label="Out of Stock"
          value={products.outOfStockProducts}
          icon={Ban}
          tone="danger"
          helper="Currently unavailable"
        />

        <StatCard
          label="Total Orders"
          value={orders.totalOrders}
          icon={ClipboardList}
          tone="info"
          helper={`${orders.cancelledOrders || 0} cancelled`}
        />
        <StatCard
          label="Pending Orders"
          value={orders.pendingOrders}
          icon={Clock}
          tone="accent"
          helper="Awaiting confirmation"
        />
        <StatCard
          label="Completed Orders"
          value={orders.deliveredOrders}
          icon={CheckCircle2}
          tone="success"
          helper="Delivered to customers"
        />
        <StatCard
          label="Total Paid Sales"
          value={revenue.totalRevenue}
          prefix="৳"
          icon={Wallet}
          tone="primary"
          helper={`${revenue.paidTransactions || 0} paid transactions`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <ChartCard
          title="Paid Sales (Last 30 Days)"
          description="Daily paid store revenue in BDT"
          className="lg:col-span-7"
        >
          {salesOverTime.length === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">
              No paid sales recorded in the last 30 days yet.
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={salesOverTime}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="mgrRevGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "var(--muted)", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => String(v).slice(5)}
                  />
                  <YAxis
                    tick={{ fill: "var(--muted)", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `৳${v}`}
                  />
                  <Tooltip
                    content={
                      <ChartTooltip formatValue={(v) => formatBDT(v)} />
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="var(--chart-1)"
                    strokeWidth={2.5}
                    fill="url(#mgrRevGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

        <ChartCard
          title="Orders by Status"
          description="Distribution across fulfilment stages"
          className="lg:col-span-5"
        >
          {statusBreakdown.length === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">
              No store orders yet.
            </div>
          ) : (
            <div className="h-72 w-full">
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
                    fill="var(--chart-2)"
                    radius={[0, 8, 8, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Low &amp; Out-of-Stock Alerts
              </h3>
              <p className="text-xs text-muted">
                Active products with 5 or fewer units left
              </p>
            </div>
            <Link
              href="/dashboard/manager/store"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Manage inventory &rarr;
            </Link>
          </div>

          {lowStockAlerts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted">
              All active products are well stocked.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {lowStockAlerts.map((item) => (
                <li
                  key={String(item._id)}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {item.image && (
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-border bg-elevated">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="40px"
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted">{item.unit}</p>
                    </div>
                  </div>
                  <StatusBadge
                    status={item.stock === 0 ? "Out of Stock" : "Low Stock"}
                  />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="space-y-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Top Selling Products
            </h3>
            <p className="text-xs text-muted">
              Best performers by paid revenue
            </p>
          </div>

          {topProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted">
              Paid product sales will rank here once orders are completed.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {topProducts.map((item) => (
                <li
                  key={String(item.productId)}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted tabular-nums">
                      {item.unitsSold} sold &middot; {item.unit}
                    </p>
                  </div>
                  <Badge tone="primary" className="tabular-nums">
                    {formatBDT(item.revenue)}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
