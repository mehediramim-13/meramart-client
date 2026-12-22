"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  MapPin,
  Pencil,
  Phone,
  PlusCircle,
  Store,
  Trash2,
  UserCog,
} from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Pagination from "@/components/ui/Pagination";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import {
  createAdminStore,
  deleteAdminStore,
  getAdminManagers,
  getAdminStores,
  updateAdminStore,
} from "@/services/admin.service";
import { storeFormSchema } from "@/lib/validators";
import { queryKeys } from "@/lib/query-keys";

function StoreModalForm({ initial, managers = [], onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(storeFormSchema),
    defaultValues: {
      name: initial?.name || "",
      address: initial?.address || "",
      phone: initial?.contact?.phone || "",
      email: initial?.contact?.email || "",
      manager: initial?.manager?._id ? String(initial.manager._id) : "",
      isActive: initial?.isActive ?? true,
    },
  });

  const currentManagerId = initial?.manager?._id
    ? String(initial.manager._id)
    : null;
  const availableManagers = managers.filter(
    (m) => m.isActive && (!m.store || m.id === currentManagerId)
  );

  async function submit(values) {
    await onSubmit({
      name: values.name,
      address: values.address,
      contact: { phone: values.phone, email: values.email || "" },
      manager: values.manager || null,
      isActive: Boolean(values.isActive),
    });
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
      <Input
        label="Store name"
        placeholder="e.g. Green Basket Dhanmondi"
        required
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="Store address"
        placeholder="House, Road, Neighbourhood, City"
        required
        error={errors.address?.message}
        {...register("address")}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Contact phone"
          placeholder="+880 17XX-XXXXXX"
          required
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Input
          label="Contact email (optional)"
          type="email"
          placeholder="store@meramart.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>
      <Select
        label="Assign Store Manager"
        icon={UserCog}
        placeholder="Unassigned (assign later)"
        options={availableManagers.map((m) => ({
          value: m.id,
          label: `${m.name} (${m.email})`,
        }))}
        error={errors.manager?.message}
        {...register("manager")}
      />
      <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
        <input
          type="checkbox"
          className="size-4 accent-primary"
          {...register("isActive")}
        />
        <span>Store is active on MeraMart</span>
      </label>

      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {initial ? "Save Changes" : "Create Store"}
        </Button>
      </div>
    </form>
  );
}

export default function AdminStoresPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const storesQuery = useQuery({
    queryKey: queryKeys.adminStores({ page, limit: 15 }),
    queryFn: () => getAdminStores({ page, limit: 15 }),
  });

  const managersQuery = useQuery({
    queryKey: queryKeys.adminManagers,
    queryFn: getAdminManagers,
  });

  const createMutation = useMutation({
    mutationFn: createAdminStore,
    onSuccess: () => {
      toast.success("Store created");
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
    onError: (err) => toast.error(err?.message || "Could not create store"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateAdminStore({ id, payload }),
    onSuccess: () => {
      toast.success("Store updated");
      setEditTarget(null);
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
    onError: (err) => toast.error(err?.message || "Could not update store"),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminStore,
    onSuccess: () => {
      toast.success("Store deleted");
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
    onError: (err) => toast.error(err?.message || "Could not delete store"),
  });

  const stores = storesQuery.data?.stores || [];
  const meta = storesQuery.data?.meta || { page: 1, totalPages: 1 };
  const managers = managersQuery.data || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Marketplace Partners"
        title="Stores Management"
        description="Create neighbourhood stores, assign store managers, and toggle storefront visibility."
        size="md"
        action={
          <Button
            variant="primary"
            onClick={() => {
              setEditTarget(null);
              setModalOpen(true);
            }}
          >
            <PlusCircle className="size-4" aria-hidden="true" />
            Add Store
          </Button>
        }
      />

      {storesQuery.isLoading ? (
        <TableRowSkeleton cols={5} rows={5} />
      ) : storesQuery.isError ? (
        <ErrorState
          title="Could not load stores"
          message={storesQuery.error?.message}
          onRetry={storesQuery.refetch}
        />
      ) : stores.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No stores yet"
          description="Create your first neighbourhood grocery store and assign a manager."
          actionLabel="Add Store"
          onAction={() => {
            setEditTarget(null);
            setModalOpen(true);
          }}
        />
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2">
            {stores.map((store) => (
              <Card key={String(store._id)} className="flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {store.name}
                      </h3>
                      <p className="mt-0.5 flex items-start gap-1.5 text-xs text-muted">
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span>{store.address}</span>
                      </p>
                    </div>
                    <StatusBadge
                      status={store.isActive ? "Active" : "Inactive"}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    {store.contact?.phone && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-elevated px-2.5 py-1 text-foreground">
                        <Phone className="size-3 text-primary" />
                        {store.contact.phone}
                      </span>
                    )}
                    {store.manager ? (
                      <Badge tone="primary">
                        Manager: {store.manager.name}
                      </Badge>
                    ) : (
                      <Badge tone="warning">No manager assigned</Badge>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 border-t border-border pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditTarget(store);
                      setModalOpen(true);
                    }}
                  >
                    <Pencil className="size-3.5" />
                    Edit / Assign
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(store)}
                    className="text-danger hover:bg-danger/10"
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </Button>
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

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditTarget(null);
        }}
        title={editTarget ? `Edit ${editTarget.name}` : "Create Store"}
        size="md"
      >
        <StoreModalForm
          key={editTarget?._id || "new-store"}
          initial={editTarget}
          managers={managers}
          onCancel={() => {
            setModalOpen(false);
            setEditTarget(null);
          }}
          onSubmit={async (payload) => {
            if (editTarget) {
              await updateMutation.mutateAsync({
                id: String(editTarget._id),
                payload,
              });
            } else {
              await createMutation.mutateAsync(payload);
            }
          }}
        />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteMutation.mutate(String(deleteTarget._id));
        }}
        loading={deleteMutation.isPending}
        title={`Delete "${deleteTarget?.name || "store"}"?`}
        description="Stores with existing products or orders cannot be deleted — deactivate them instead."
        confirmLabel="Delete Store"
      />
    </div>
  );
}
