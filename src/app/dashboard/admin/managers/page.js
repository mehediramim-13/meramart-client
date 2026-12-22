"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Power, Store, UserCog } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Select from "@/components/ui/Select";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import {
  getAdminManagers,
  getAdminStores,
  updateAdminStore,
  updateUserStatus,
} from "@/services/admin.service";
import { queryKeys } from "@/lib/query-keys";
import { formatDate, getInitials } from "@/lib/format";

export default function AdminManagersPage() {
  const queryClient = useQueryClient();
  const [toggleTarget, setToggleTarget] = useState(null);
  const [assignTarget, setAssignTarget] = useState(null);
  const [selectedStoreId, setSelectedStoreId] = useState("");

  const managersQuery = useQuery({
    queryKey: queryKeys.adminManagers,
    queryFn: getAdminManagers,
  });

  const storesQuery = useQuery({
    queryKey: queryKeys.adminStores({ page: 1, limit: 100 }),
    queryFn: () => getAdminStores({ page: 1, limit: 100 }),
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

  const assignMutation = useMutation({
    mutationFn: async ({ manager, nextStoreId }) => {
      const currentStoreId = manager.store?._id
        ? String(manager.store._id)
        : "";

      if (currentStoreId && currentStoreId !== nextStoreId) {
        await updateAdminStore({
          id: currentStoreId,
          payload: { manager: null },
        });
      }

      if (nextStoreId && nextStoreId !== currentStoreId) {
        await updateAdminStore({
          id: nextStoreId,
          payload: { manager: manager.id },
        });
      }
    },
    onSuccess: () => {
      toast.success(
        selectedStoreId
          ? `Assigned store to ${assignTarget?.name}`
          : `Unassigned ${assignTarget?.name} from store`
      );
      setAssignTarget(null);
      setSelectedStoreId("");
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not assign store");
    },
  });

  function openAssignModal(mgr) {
    setAssignTarget(mgr);
    setSelectedStoreId(mgr.store?._id ? String(mgr.store._id) : "");
  }

  const managers = managersQuery.data || [];
  const stores = storesQuery.data?.stores || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Partner Team"
        title="Store Managers"
        description="Review registered store managers, assign them to stores, and activate or deactivate accounts."
        size="md"
        action={
          <Button href="/dashboard/admin/stores" variant="outline">
            <Store className="size-4" aria-hidden="true" />
            Manage Stores
          </Button>
        }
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
                  <th className="px-5 py-3.5 text-right">Actions</th>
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
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!mgr.isActive}
                          onClick={() => openAssignModal(mgr)}
                        >
                          <Store className="size-3.5" aria-hidden="true" />
                          {mgr.store ? "Change Store" : "Assign Store"}
                        </Button>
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
                      </div>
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
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!mgr.isActive}
                      onClick={() => openAssignModal(mgr)}
                    >
                      {mgr.store ? "Change Store" : "Assign Store"}
                    </Button>
                    <Button
                      variant={mgr.isActive ? "danger" : "primary"}
                      size="sm"
                      onClick={() => setToggleTarget(mgr)}
                    >
                      {mgr.isActive ? "Deactivate" : "Activate"}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      <Modal
        open={Boolean(assignTarget)}
        onClose={() => setAssignTarget(null)}
        title={`Assign Store to ${assignTarget?.name || "Manager"}`}
        description="Each store has one active manager. Pick an available store below or create a new store first."
        size="sm"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setAssignTarget(null)}
              disabled={assignMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              loading={assignMutation.isPending}
              onClick={() => {
                if (!assignTarget) return;
                assignMutation.mutate({
                  manager: assignTarget,
                  nextStoreId: selectedStoreId,
                });
              }}
            >
              Save Assignment
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="Store"
            icon={Store}
            value={selectedStoreId}
            onChange={(e) => setSelectedStoreId(e.target.value)}
            placeholder="Unassigned (no store)"
            options={stores.map((st) => {
              const currentMgrName =
                st.manager && String(st.manager._id) !== assignTarget?.id
                  ? ` — currently ${st.manager.name}`
                  : st.manager
                    ? " — current store"
                    : " — available";
              return {
                value: String(st._id),
                label: `${st.name}${currentMgrName}`,
              };
            })}
          />
          <p className="text-xs text-muted">
            Need a brand new store for {assignTarget?.name}?{" "}
            <Link
              href="/dashboard/admin/stores"
              className="font-semibold text-primary hover:underline"
            >
              Create one in Stores &rarr;
            </Link>
          </p>
        </div>
      </Modal>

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
