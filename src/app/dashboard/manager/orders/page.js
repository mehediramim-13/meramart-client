"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ClipboardList, Search } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import StatusBadge from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import {
  getManagerOrders,
  updateManagerOrderStatus,
} from "@/services/manager.service";
import {
  ALL_ORDER_STATUSES,
  ORDER_STATUS_TRANSITIONS,
} from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT, formatDateTime } from "@/lib/format";

export default function ManagerOrdersPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  const params = {
    status: statusFilter || undefined,
    search: search.trim() || undefined,
    page,
    limit: 15,
  };

  const ordersQuery = useQuery({
    queryKey: queryKeys.managerOrders(params),
    queryFn: () => getManagerOrders(params),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, orderStatus }) =>
      updateManagerOrderStatus({ id, orderStatus }),
    onSuccess: (updated) => {
      toast.success(
        `Order ${updated.orderNumber} updated to ${updated.orderStatus}`
      );
      queryClient.invalidateQueries({ queryKey: ["manager"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not update order status");
    },
    onSettled: () => setUpdatingId(null),
  });

  function handleStatusChange(order, nextStatus) {
    if (!nextStatus || nextStatus === order.orderStatus) return;
    setUpdatingId(String(order._id));
    statusMutation.mutate({ id: String(order._id), orderStatus: nextStatus });
  }

  const orders = ordersQuery.data?.orders || [];
  const meta = ordersQuery.data?.meta || { page: 1, totalPages: 1 };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Fulfilment"
        title="Store Orders"
        description="Confirm incoming orders and update delivery stages in real time."
        size="md"
      />

      <Card className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          icon={Search}
          placeholder="Search by order number or customer..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1"
        />
        <Select
          aria-label="Filter orders by status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          placeholder="All Statuses"
          options={ALL_ORDER_STATUSES.map((s) => ({ value: s, label: s }))}
          className="sm:w-56"
        />
      </Card>

      {ordersQuery.isLoading ? (
        <TableRowSkeleton cols={6} rows={6} />
      ) : ordersQuery.isError ? (
        <ErrorState
          title="Could not load store orders"
          message={ordersQuery.error?.message}
          onRetry={ordersQuery.refetch}
        />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No store orders found"
          description="Incoming customer orders for your store will appear here."
        />
      ) : (
        <>
          <Card padded={false} className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-elevated/60 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3.5">Order</th>
                  <th className="px-4 py-3.5">Customer</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5">Total</th>
                  <th className="px-4 py-3.5">Payment</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Update Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((order) => {
                  const id = String(order._id);
                  const nextOptions =
                    ORDER_STATUS_TRANSITIONS[order.orderStatus] || [];
                  const busy = updatingId === id;

                  return (
                    <tr
                      key={id}
                      className="transition-colors hover:bg-elevated/40"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-mono font-bold text-foreground">
                          {order.orderNumber}
                        </p>
                        <p className="text-xs text-muted">
                          {order.items?.length || 0} item(s) &middot;{" "}
                          {order.paymentMethod}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-foreground">
                          {order.deliveryInfo?.fullName ||
                            order.customer?.name ||
                            "Customer"}
                        </p>
                        <p className="text-xs text-muted">
                          {order.deliveryInfo?.phone || order.customer?.email}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted">
                        {formatDateTime(order.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-foreground tabular-nums">
                        {formatBDT(order.total)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={order.paymentStatus} />
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={order.orderStatus} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {nextOptions.length > 0 ? (
                          <Select
                            aria-label={`Update status for ${order.orderNumber}`}
                            disabled={busy}
                            value=""
                            onChange={(e) =>
                              handleStatusChange(order, e.target.value)
                            }
                            placeholder={busy ? "Updating..." : "Advance to..."}
                            options={nextOptions.map((st) => ({
                              value: st,
                              label: st,
                            }))}
                            className="ml-auto w-48"
                          />
                        ) : (
                          <span className="text-xs font-medium text-muted">
                            Final stage
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          <div className="grid gap-4 lg:hidden">
            {orders.map((order) => {
              const id = String(order._id);
              const nextOptions =
                ORDER_STATUS_TRANSITIONS[order.orderStatus] || [];
              const busy = updatingId === id;

              return (
                <Card key={id} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold text-foreground">
                      {order.orderNumber}
                    </span>
                    <span className="font-display text-lg font-bold text-primary tabular-nums">
                      {formatBDT(order.total)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge status={order.orderStatus} />
                    <StatusBadge status={order.paymentStatus} />
                  </div>
                  <div className="text-xs text-muted">
                    <p className="font-semibold text-foreground">
                      {order.deliveryInfo?.fullName || order.customer?.name}
                    </p>
                    <p>{formatDateTime(order.createdAt)}</p>
                  </div>
                  {nextOptions.length > 0 && (
                    <Select
                      label="Update Status"
                      disabled={busy}
                      value=""
                      onChange={(e) => handleStatusChange(order, e.target.value)}
                      placeholder={busy ? "Updating..." : "Choose next stage"}
                      options={nextOptions.map((st) => ({
                        value: st,
                        label: st,
                      }))}
                    />
                  )}
                </Card>
              );
            })}
          </div>

          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
