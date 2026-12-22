"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Receipt, Search } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { getAdminTransactions } from "@/services/admin.service";
import { PAYMENT_METHOD, PAYMENT_STATUS } from "@/lib/constants";
import { formatBDT, formatDateTime } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";

export default function AdminTransactionsPage() {
  const [status, setStatus] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const params = {
    status: status || undefined,
    paymentMethod: paymentMethod || undefined,
    search: search.trim() || undefined,
    page,
    limit: 15,
  };

  const txQuery = useQuery({
    queryKey: queryKeys.adminTransactions(params),
    queryFn: () => getAdminTransactions(params),
  });

  const transactions = txQuery.data?.transactions || [];
  const meta = txQuery.data?.meta || { page: 1, totalPages: 1, total: 0 };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Payment Ledger"
        title="Transactions"
        description="Inspect verified Stripe and Cash on Delivery transactions across all partner stores."
        size="md"
      />

      <Card className="grid gap-3 sm:grid-cols-12">
        <Input
          icon={Search}
          placeholder="Search transaction ID..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="sm:col-span-6"
        />
        <Select
          aria-label="Filter by payment status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          placeholder="All Statuses"
          options={[
            { value: PAYMENT_STATUS.PAID, label: "Paid" },
            { value: PAYMENT_STATUS.UNPAID, label: "Unpaid" },
          ]}
          className="sm:col-span-3"
        />
        <Select
          aria-label="Filter by payment method"
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setPage(1);
          }}
          placeholder="All Methods"
          options={[
            { value: PAYMENT_METHOD.STRIPE, label: "Stripe" },
            { value: PAYMENT_METHOD.COD, label: "Cash on Delivery" },
          ]}
          className="sm:col-span-3"
        />
      </Card>

      {txQuery.isLoading ? (
        <TableRowSkeleton cols={6} rows={6} />
      ) : txQuery.isError ? (
        <ErrorState
          title="Could not load transactions"
          message={txQuery.error?.message}
          onRetry={txQuery.refetch}
        />
      ) : transactions.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No transactions found"
          description="Matching payment transactions will appear here as orders are completed."
        />
      ) : (
        <>
          <Card padded={false} className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-elevated/60 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3.5">Transaction ID</th>
                  <th className="px-4 py-3.5">Order</th>
                  <th className="px-4 py-3.5">Customer</th>
                  <th className="px-4 py-3.5">Method</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {transactions.map((tx) => (
                  <tr
                    key={String(tx._id)}
                    className="transition-colors hover:bg-elevated/40"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-foreground">
                      <span className="block max-w-52 truncate" title={tx.transactionId}>
                        {tx.transactionId}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs font-bold text-foreground">
                        {tx.order?.orderNumber || "—"}
                      </p>
                      <p className="text-xs text-muted">
                        {tx.store?.name || ""}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-foreground">
                        {tx.customer?.name || "Customer"}
                      </p>
                      <p className="text-xs text-muted">{tx.customer?.email}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge tone="neutral">{tx.paymentMethod}</Badge>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-primary tabular-nums">
                      {formatBDT(tx.amount)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right text-xs text-muted">
                      {formatDateTime(tx.time || tx.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <div className="grid gap-4 lg:hidden">
            {transactions.map((tx) => (
              <Card key={String(tx._id)} className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-bold text-foreground">
                      {tx.transactionId}
                    </p>
                    <p className="text-xs text-muted">
                      Order {tx.order?.orderNumber || "—"} &middot;{" "}
                      {tx.customer?.name || "Customer"}
                    </p>
                  </div>
                  <StatusBadge status={tx.status} />
                </div>
                <div className="flex items-center justify-between border-t border-border pt-2.5">
                  <Badge tone="neutral">{tx.paymentMethod}</Badge>
                  <div className="text-right">
                    <p className="font-display text-lg font-bold text-primary tabular-nums">
                      {formatBDT(tx.amount)}
                    </p>
                    <p className="text-[11px] text-muted">
                      {formatDateTime(tx.time || tx.createdAt)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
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
