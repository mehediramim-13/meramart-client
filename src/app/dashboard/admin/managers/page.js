"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Power, Store, UserCog } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { getAdminManagers, updateUserStatus } from "@/services/admin.service";
import { queryKeys } from "@/lib/query-keys";
import { formatDate, getInitials } from "@/lib/format";

export default function AdminManagersPage() {
  const queryClient = useQueryClient();
  const [toggleTarget, setToggleTarget] = useState(null);

  const managersQuery = useQuery({
    queryKey: queryKeys.adminManagers,
    queryFn: getAdminManagers,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, isActive }) => updateUserStatus({ id, isActive }),
    onSuccess: (updated) => {
      toast.success(
        `${updated.name} is now ${updated.isActive ? "Active" : "Inactive"}`
      );
      setToggleTarget(null);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not update manager status");
    },
  });

  const managers = managersQuery.data || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Partner Team"
        title="Store Managers"
        description="Review registered store managers, see their assigned stores, and activate or deactivate accounts."
        size="md"
      />

      {managersQuery.isLoading ? (
        <TableRowSkeleton cols={5} rows={5} />
      ) : managersQuery.isError ? (
        <ErrorState
          title="Could not load store managers"
          message={managersQuery.error?.message}
          onRetry={managersQuery.refetch}
        />
      ) : managers.length === 0 ? (
        <EmptyState
          icon={UserCog}
          title="No store managers registered"
          description="Users who sign up with the Store Manager role will appear here."
        />
      ) : (
        <>
          <Card padded={false} className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-elevated/60 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3.5">Manager</th>
                  <th className="px-4 py-3.5">Assigned Store</th>
                  <th className="px-4 py-3.5">Joined</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {managers.map((mgr) => (
                  <tr
                    key={mgr.id}
                    className="transition-colors hover:bg-elevated/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                          {getInitials(mgr.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground">
                            {mgr.name}
                          </p>
                          <p className="text-xs text-muted">{mgr.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      {mgr.store ? (
                        <Badge tone="primary">
                          <Store className="size-3" aria-hidden="true" />
                          {mgr.store.name}
                        </Badge>
                      ) : (
                        <Badge tone="neutral">Unassigned</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted">
                      {formatDate(mgr.createdAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge
                        status={mgr.isActive ? "Active" : "Inactive"}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Button
                        variant={mgr.isActive ? "outline" : "primary"}
                        size="sm"
                        onClick={() => setToggleTarget(mgr)}
                        className={
                          mgr.isActive
                            ? "border-danger/40 text-danger hover:border-danger hover:bg-danger/10 hover:text-danger"
                            : ""
                        }
                      >
                        <Power className="size-3.5" aria-hidden="true" />
                        {mgr.isActive ? "Deactivate" : "Activate"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <div className="grid gap-4 md:hidden">
            {managers.map((mgr) => (
              <Card key={mgr.id} className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-foreground">{mgr.name}</p>
                    <p className="text-xs text-muted">{mgr.email}</p>
                  </div>
                  <StatusBadge status={mgr.isActive ? "Active" : "Inactive"} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  {mgr.store ? (
                    <Badge tone="primary">{mgr.store.name}</Badge>
                  ) : (
                    <Badge tone="neutral">Unassigned</Badge>
                  )}
                  <Button
                    variant={mgr.isActive ? "danger" : "primary"}
                    size="sm"
                    onClick={() => setToggleTarget(mgr)}
                  >
                    {mgr.isActive ? "Deactivate" : "Activate"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(toggleTarget)}
        onClose={() => setToggleTarget(null)}
        onConfirm={() => {
          if (!toggleTarget) return;
          statusMutation.mutate({
            id: toggleTarget.id,
            isActive: !toggleTarget.isActive,
          });
        }}
        loading={statusMutation.isPending}
        variant={toggleTarget?.isActive ? "danger" : "primary"}
        title={
          toggleTarget?.isActive
            ? `Deactivate ${toggleTarget.name}?`
            : `Activate ${toggleTarget?.name}?`
        }
        description={
          toggleTarget?.isActive
            ? "Deactivated managers cannot sign in or manage their store until reactivated."
            : "This manager will regain access to their assigned store dashboard."
        }
        confirmLabel={toggleTarget?.isActive ? "Deactivate" : "Activate"}
      />
    </div>
  );
}
