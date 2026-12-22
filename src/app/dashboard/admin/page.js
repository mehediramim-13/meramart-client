"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Boxes,
  CheckCircle2,
  ClipboardList,
  Clock,
  Store,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/dashboard/StatCard";
import ChartCard, { ChartTooltip } from "@/components/dashboard/ChartCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Skeleton, { StatCardSkeleton } from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import { getAdminOverview } from "@/services/admin.service";
import { ROLES } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT } from "@/lib/format";

const PIE_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
];

export default function AdminOverviewPage() {
  const overviewQuery = useQuery({
    queryKey: queryKeys.adminOverview,
    queryFn: getAdminOverview,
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
    return (
      <ErrorState
        title="Could not load admin overview"
        message={overviewQuery.error?.message}
        onRetry={overviewQuery.refetch}
      />
    );
  }

  const data = overviewQuery.data || {};
  const roleMap = new Map(
    (data.users?.byRole || []).map((r) => [r.role, r.count])
  );
  const customerCount = roleMap.get(ROLES.CUSTOMER) || 0;
  const managerCount = roleMap.get(ROLES.MANAGER) || 0;

  const stores = data.stores || {};
  const products = data.products || {};
  const orders = data.orders || {};
  const revenue = data.revenue || {};
  const salesOverTime = data.salesOverTime || [];
  const statusBreakdown = orders.statusBreakdown || [];
  const paymentBreakdown = orders.paymentMethodBreakdown || [];
  const topStores = data.topStores || [];
  const topProducts = data.topProducts || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Platform Control"
        title="Admin Overview"
        description="Real-time metrics across users, partner stores, catalogues, orders, and verified paid revenue."
        size="md"
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Customers"
          value={customerCount}
          icon={Users}
          tone="primary"
          helper={`${data.users?.totalUsers || 0} total accounts`}
        />
        <StatCard
          label="Store Managers"
          value={managerCount}
          icon={UserCog}
          tone="info"
          helper={`${data.users?.activeUsers || 0} active users`}
        />
        <StatCard
          label="Partner Stores"
          value={stores.totalStores}
          icon={Store}
          tone="accent"
          helper={`${stores.activeStores || 0} active`}
        />
        <StatCard
          label="Catalogue Products"
          value={products.totalProducts}
          icon={Boxes}
          tone="neutral"
          helper={`${products.outOfStockProducts || 0} out of stock`}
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
          helper="Waiting for store action"
        />
        <StatCard
          label="Delivered Orders"
          value={orders.deliveredOrders}
          icon={CheckCircle2}
          tone="success"
          helper="Completed deliveries"
        />
        <StatCard
          label="Paid Revenue"
          value={revenue.totalRevenue}
          prefix="৳"
          icon={Wallet}
          tone="primary"
          helper={`${revenue.paidTransactions || 0} paid transactions`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <ChartCard
          title="Paid Revenue Trend (Last 30 Days)"
          description="Platform-wide verified paid revenue in BDT"
          className="lg:col-span-7"
        >
          {salesOverTime.length === 0 ? (
            <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">
              No paid revenue recorded in the last 30 days yet.
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={salesOverTime}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.38} />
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
                    content={<ChartTooltip formatValue={(v) => formatBDT(v)} />}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="var(--chart-1)"
                    strokeWidth={2.5}
                    fill="url(#adminRevGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

        <ChartCard
          title="Order Status Breakdown"
          description="Live volume across every order stage"
          className="lg:col-span-5"
        >
          {statusBreakdown.length === 0 ? (
            <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">
              No order data available yet.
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

      <div className="grid gap-6 lg:grid-cols-12">
        <ChartCard
          title="Payment Methods"
          description="Orders split by COD vs Stripe Checkout"
          className="lg:col-span-4"
        >
          {paymentBreakdown.length === 0 ? (
            <div className="flex h-60 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">
              No payment data yet.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentBreakdown}
                      dataKey="count"
                      nameKey="paymentMethod"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={78}
                      paddingAngle={4}
                    >
                      {paymentBreakdown.map((entry, idx) => (
                        <Cell
                          key={entry.paymentMethod}
                          fill={PIE_COLORS[idx % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 text-xs">
                {paymentBreakdown.map((entry, idx) => (
                  <div
                    key={entry.paymentMethod}
                    className="flex items-center gap-1.5"
                  >
                    <span
                      className="size-2.5 rounded-full"
                      style={{
                        backgroundColor: PIE_COLORS[idx % PIE_COLORS.length],
                      }}
                    />
                    <span className="font-semibold text-foreground">
                      {entry.paymentMethod}
                    </span>
                    <span className="text-muted tabular-nums">
                      ({entry.count})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </ChartCard>

        <Card className="space-y-4 lg:col-span-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Top Stores by Revenue
            </h3>
            <p className="text-xs text-muted">Verified paid transactions</p>
          </div>
          {topStores.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">
              No store revenue recorded yet.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {topStores.map((st) => (
                <li
                  key={String(st.storeId)}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {st.name}
                    </p>
                    <p className="text-xs text-muted tabular-nums">
                      {st.paidOrders ?? st.transactions ?? 0} paid order(s)
                    </p>
                  </div>
                  <Badge tone="primary" className="tabular-nums">
                    {formatBDT(st.revenue)}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="space-y-4 lg:col-span-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Top Selling Products
            </h3>
            <p className="text-xs text-muted">Across all active stores</p>
          </div>
          {topProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">
              No paid product sales yet.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {topProducts.map((p) => (
                <li
                  key={String(p.productId)}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {p.name}
                    </p>
                    <p className="text-xs text-muted tabular-nums">
                      {p.unitsSold} sold &middot; {p.unit}
                    </p>
                  </div>
                  <Badge tone="accent-soft" className="tabular-nums">
                    {formatBDT(p.revenue)}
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
