"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, PlusCircle, Ticket, Trash2 } from "lucide-react";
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
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import {
  createAdminCoupon,
  deleteAdminCoupon,
  getAdminCoupons,
  updateAdminCoupon,
} from "@/services/admin.service";
import { COUPON_TYPE } from "@/lib/constants";
import { couponFormSchema } from "@/lib/validators";
import { formatBDT, formatDate } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";

function toDateInput(val) {
  if (!val) {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  }
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
}

function CouponModalForm({ initial, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(couponFormSchema),
    defaultValues: {
      code: initial?.code || "",
      type: initial?.type || COUPON_TYPE.PERCENTAGE,
      value: initial?.value ?? 10,
      minOrderAmount: initial?.minOrderAmount ?? 0,
      maxDiscount: initial?.maxDiscount ?? "",
      expiry: toDateInput(initial?.expiry),
      usageLimit: initial?.usageLimit ?? 100,
      isActive: initial?.isActive ?? true,
    },
  });

  const selectedType = useWatch({ control, name: "type" });

  async function submit(values) {
    await onSubmit({
      code: values.code,
      type: values.type,
      value: Number(values.value),
      minOrderAmount: Number(values.minOrderAmount || 0),
      maxDiscount:
        values.maxDiscount === null || values.maxDiscount === ""
          ? null
          : Number(values.maxDiscount),
      expiry: new Date(`${values.expiry}T23:59:59.000Z`).toISOString(),
      usageLimit: Number(values.usageLimit),
      isActive: Boolean(values.isActive),
    });
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Coupon code"
          placeholder="FRESH15"
          required
          error={errors.code?.message}
          {...register("code")}
        />
        <Select
          label="Discount type"
          required
          options={[
            { value: COUPON_TYPE.PERCENTAGE, label: "Percentage (%)" },
            { value: COUPON_TYPE.FIXED, label: "Fixed Amount (৳)" },
          ]}
          error={errors.type?.message}
          {...register("type")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label={selectedType === COUPON_TYPE.PERCENTAGE ? "Value (%)" : "Value (৳)"}
          type="number"
          step="0.01"
          min="1"
          required
          error={errors.value?.message}
          {...register("value")}
        />
        <Input
          label="Min Order (৳)"
          type="number"
          min="0"
          error={errors.minOrderAmount?.message}
          {...register("minOrderAmount")}
        />
        <Input
          label="Max Discount (৳)"
          type="number"
          min="1"
          placeholder="Optional"
          error={errors.maxDiscount?.message}
          {...register("maxDiscount")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Expiry Date"
          type="date"
          required
          error={errors.expiry?.message}
          {...register("expiry")}
        />
        <Input
          label="Usage Limit"
          type="number"
          min="1"
          step="1"
          required
          error={errors.usageLimit?.message}
          {...register("usageLimit")}
        />
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
        <input
          type="checkbox"
          className="size-4 accent-primary"
          {...register("isActive")}
        />
        <span>Coupon is active for checkout</span>
      </label>

      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {initial ? "Save Coupon" : "Create Coupon"}
        </Button>
      </div>
    </form>
  );
}

export default function AdminCouponsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const couponsQuery = useQuery({
    queryKey: queryKeys.adminCoupons,
    queryFn: getAdminCoupons,
  });

  const createMutation = useMutation({
    mutationFn: createAdminCoupon,
    onSuccess: () => {
      toast.success("Coupon created");
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: queryKeys.adminCoupons });
    },
    onError: (err) => toast.error(err?.message || "Could not create coupon"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateAdminCoupon({ id, payload }),
    onSuccess: () => {
      toast.success("Coupon updated");
      setEditTarget(null);
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: queryKeys.adminCoupons });
    },
    onError: (err) => toast.error(err?.message || "Could not update coupon"),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminCoupon,
    onSuccess: () => {
      toast.success("Coupon deleted");
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: queryKeys.adminCoupons });
    },
    onError: (err) => toast.error(err?.message || "Could not delete coupon"),
  });

  const coupons = couponsQuery.data || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Promotions"
        title="Coupons Management"
        description="Create percentage or fixed promo codes with minimum order rules, caps, and usage limits."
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
            Add Coupon
          </Button>
        }
      />

      {couponsQuery.isLoading ? (
        <TableRowSkeleton cols={6} rows={5} />
      ) : couponsQuery.isError ? (
        <ErrorState
          title="Could not load coupons"
          message={couponsQuery.error?.message}
          onRetry={couponsQuery.refetch}
        />
      ) : coupons.length === 0 ? (
        <EmptyState
          icon={Ticket}
          title="No coupons created yet"
          description="Create promotional codes that shoppers can redeem at checkout."
          actionLabel="Add Coupon"
          onAction={() => {
            setEditTarget(null);
            setModalOpen(true);
          }}
        />
      ) : (
        <>
          <Card padded={false} className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-elevated/60 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Discount</th>
                  <th className="px-4 py-3.5">Min Order</th>
                  <th className="px-4 py-3.5">Usage</th>
                  <th className="px-4 py-3.5">Expires</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {coupons.map((c) => {
                  const expired = new Date(c.expiry) <= new Date();
                  return (
                    <tr
                      key={String(c._id)}
                      className="transition-colors hover:bg-elevated/40"
                    >
                      <td className="px-5 py-3.5">
                        <span className="rounded-lg border border-primary/25 bg-primary-soft px-2.5 py-1 font-mono text-xs font-bold text-primary">
                          {c.code}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-foreground tabular-nums">
                        {c.type === COUPON_TYPE.PERCENTAGE
                          ? `${c.value}%`
                          : formatBDT(c.value)}
                        {c.maxDiscount ? (
                          <span className="ml-1 text-xs font-normal text-muted">
                            (max {formatBDT(c.maxDiscount)})
                          </span>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5 text-muted tabular-nums">
                        {formatBDT(c.minOrderAmount || 0)}
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">
                        <span className="font-semibold text-foreground">
                          {c.usedCount || 0}
                        </span>
                        <span className="text-muted"> / {c.usageLimit}</span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted">
                        {formatDate(c.expiry)}
                        {expired && (
                          <Badge tone="danger" className="ml-2">
                            Expired
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge
                          status={c.isActive && !expired ? "Active" : "Inactive"}
                        />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setEditTarget(c);
                              setModalOpen(true);
                            }}
                          >
                            <Pencil className="size-3.5" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteTarget(c)}
                            className="text-danger hover:bg-danger/10"
                          >
                            <Trash2 className="size-3.5" />
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          <div className="grid gap-4 md:hidden">
            {coupons.map((c) => {
              const expired = new Date(c.expiry) <= new Date();
              return (
                <Card key={String(c._id)} className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-primary-soft px-2.5 py-1 font-mono text-xs font-bold text-primary">
                      {c.code}
                    </span>
                    <StatusBadge
                      status={c.isActive && !expired ? "Active" : "Inactive"}
                    />
                  </div>
                  <p className="text-sm font-bold text-foreground tabular-nums">
                    {c.type === COUPON_TYPE.PERCENTAGE
                      ? `${c.value}% OFF`
                      : `${formatBDT(c.value)} OFF`}{" "}
                    &middot; Min {formatBDT(c.minOrderAmount || 0)}
                  </p>
                  <p className="text-xs text-muted tabular-nums">
                    Used {c.usedCount || 0} / {c.usageLimit} &middot; Expires{" "}
                    {formatDate(c.expiry)}
                  </p>
                  <div className="flex justify-end gap-2 border-t border-border pt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditTarget(c);
                        setModalOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setDeleteTarget(c)}
                    >
                      Delete
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditTarget(null);
        }}
        title={editTarget ? `Edit Coupon ${editTarget.code}` : "Create Coupon"}
      >
        <CouponModalForm
          key={editTarget?._id || "new-coupon"}
          initial={editTarget}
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
        title={`Delete coupon "${deleteTarget?.code || ""}"?`}
        description="Customers will no longer be able to redeem this code at checkout."
        confirmLabel="Delete Coupon"
      />
    </div>
  );
}
