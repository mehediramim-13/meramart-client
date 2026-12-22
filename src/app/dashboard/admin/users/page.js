"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Power, Search, Users } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useSession } from "@/lib/auth-client";
import { getAdminUsers, updateUserStatus } from "@/services/admin.service";
import { ROLE_LABELS, ROLES } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { formatDate, getInitials } from "@/lib/format";

export default function AdminUsersPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [toggleTarget, setToggleTarget] = useState(null);

  const params = {
    search: search.trim() || undefined,
    role: roleFilter || undefined,
    isActive: statusFilter || undefined,
    page,
    limit: 15,
  };

  const usersQuery = useQuery({
    queryKey: queryKeys.adminUsers(params),
    queryFn: () => getAdminUsers(params),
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
      toast.error(err?.message || "Could not update user status");
    },
  });

  const users = usersQuery.data?.users || [];
  const meta = usersQuery.data?.meta || { page: 1, totalPages: 1 };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Directory"
        title="Users Management"
        description="Search marketplace accounts by role or status and manage account access."
        size="md"
      />

      <Card className="grid gap-3 sm:grid-cols-12">
        <Input
          icon={Search}
          placeholder="Search name, email, or phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="sm:col-span-6"
        />
        <Select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          placeholder="All Roles"
          options={[
            { value: ROLES.CUSTOMER, label: "Customer" },
            { value: ROLES.MANAGER, label: "Store Manager" },
            { value: ROLES.ADMIN, label: "Administrator" },
          ]}
          className="sm:col-span-3"
        />
        <Select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          placeholder="All Statuses"
          options={[
            { value: "true", label: "Active" },
            { value: "false", label: "Inactive" },
          ]}
          className="sm:col-span-3"
        />
      </Card>

      {usersQuery.isLoading ? (
        <TableRowSkeleton cols={5} rows={6} />
      ) : usersQuery.isError ? (
        <ErrorState
          title="Could not load users"
          message={usersQuery.error?.message}
          onRetry={usersQuery.refetch}
        />
      ) : users.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matching users"
          description="Try clearing your search or role filters."
        />
      ) : (
        <>
          <Card padded={false} className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-elevated/60 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-4 py-3.5">Role</th>
                  <th className="px-4 py-3.5">Joined</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => {
                  const isSelf = String(u.id) === String(session?.user?.id);
                  return (
                    <tr
                      key={u.id}
                      className="transition-colors hover:bg-elevated/40"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                            {getInitials(u.name)}
                          </span>
                          <div>
                            <p className="font-semibold text-foreground">
                              {u.name}
                              {isSelf && (
                                <span className="ml-1.5 text-xs text-muted">
                                  (You)
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-muted">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge
                          tone={
                            u.role === ROLES.ADMIN
                              ? "accent-soft"
                              : u.role === ROLES.MANAGER
                                ? "info"
                                : "primary"
                          }
                        >
                          {ROLE_LABELS[u.role] || u.role}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge
                          status={u.isActive ? "Active" : "Inactive"}
                        />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {!isSelf && (
                          <Button
                            variant={u.isActive ? "outline" : "primary"}
                            size="sm"
                            onClick={() => setToggleTarget(u)}
                            className={
                              u.isActive
                                ? "border-danger/40 text-danger hover:border-danger hover:bg-danger/10 hover:text-danger"
                                : ""
                            }
                          >
                            <Power className="size-3.5" aria-hidden="true" />
                            {u.isActive ? "Deactivate" : "Activate"}
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          <div className="grid gap-4 md:hidden">
            {users.map((u) => {
              const isSelf = String(u.id) === String(session?.user?.id);
              return (
                <Card key={u.id} className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-foreground">{u.name}</p>
                      <p className="text-xs text-muted">{u.email}</p>
                    </div>
                    <StatusBadge status={u.isActive ? "Active" : "Inactive"} />
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <Badge tone="neutral">{ROLE_LABELS[u.role] || u.role}</Badge>
                    {!isSelf && (
                      <Button
                        variant={u.isActive ? "danger" : "primary"}
                        size="sm"
                        onClick={() => setToggleTarget(u)}
                      >
                        {u.isActive ? "Deactivate" : "Activate"}
                      </Button>
                    )}
                  </div>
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
            ? "This user will be blocked from signing in until reactivated."
            : "This user will regain access to their MeraMart account."
        }
        confirmLabel={toggleTarget?.isActive ? "Deactivate" : "Activate"}
      />
    </div>
  );
}
