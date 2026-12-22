"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, PlusCircle, Tag, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import ImageUpload from "@/components/ui/ImageUpload";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import {
  createAdminCategory,
  deleteAdminCategory,
  getAdminCategories,
  updateAdminCategory,
} from "@/services/admin.service";
import { categoryFormSchema } from "@/lib/validators";
import { queryKeys } from "@/lib/query-keys";

function CategoryModalForm({ initial, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: initial?.name || "",
      description: initial?.description || "",
      image: initial?.image || "",
      isActive: initial?.isActive ?? true,
    },
  });

  const imgVal = useWatch({ control, name: "image" }) || "";

  return (
    <form
      onSubmit={handleSubmit((v) => onSubmit(v))}
      noValidate
      className="space-y-4"
    >
      <Input
        label="Category name"
        placeholder="e.g. Fresh Vegetables"
        required
        error={errors.name?.message}
        {...register("name")}
      />
      <Textarea
        label="Description"
        rows={3}
        placeholder="Short aisle description..."
        error={errors.description?.message}
        {...register("description")}
      />
      <ImageUpload
        label="Category Image (optional)"
        folder="categories"
        value={imgVal}
        onChange={(url) => setValue("image", url, { shouldValidate: true })}
        error={errors.image?.message}
      />
      <Input
        label="Or paste image URL"
        placeholder="https://..."
        error={errors.image?.message}
        {...register("image")}
      />
      <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
        <input
          type="checkbox"
          className="size-4 accent-primary"
          {...register("isActive")}
        />
        <span>Visible in public shop</span>
      </label>

      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {initial ? "Save Category" : "Create Category"}
        </Button>
      </div>
    </form>
  );
}

export default function AdminCategoriesPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const categoriesQuery = useQuery({
    queryKey: queryKeys.adminCategories,
    queryFn: getAdminCategories,
  });

  const createMutation = useMutation({
    mutationFn: createAdminCategory,
    onSuccess: () => {
      toast.success("Category created");
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.categories });
    },
    onError: (err) => toast.error(err?.message || "Could not create category"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateAdminCategory({ id, payload }),
    onSuccess: () => {
      toast.success("Category updated");
      setEditTarget(null);
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.categories });
    },
    onError: (err) => toast.error(err?.message || "Could not update category"),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminCategory,
    onSuccess: () => {
      toast.success("Category deleted");
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ["admin"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.categories });
    },
    onError: (err) => toast.error(err?.message || "Could not delete category"),
  });

  const categories = categoriesQuery.data || [];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Catalogue Structure"
        title="Categories Management"
        description="Organize marketplace aisles shown across the home page, shop filters, and product forms."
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
            Add Category
          </Button>
        }
      />

      {categoriesQuery.isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((k) => (
            <Skeleton key={k} className="h-52 w-full rounded-2xl" />
          ))}
        </div>
      ) : categoriesQuery.isError ? (
        <ErrorState
          title="Could not load categories"
          message={categoriesQuery.error?.message}
          onRetry={categoriesQuery.refetch}
        />
      ) : categories.length === 0 ? (
        <EmptyState
          icon={Tag}
          title="No categories yet"
          description="Create grocery categories to organize store listings."
          actionLabel="Add Category"
          onAction={() => {
            setEditTarget(null);
            setModalOpen(true);
          }}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Card
              key={String(cat._id)}
              padded={false}
              className="flex flex-col overflow-hidden"
            >
              <div className="relative h-32 w-full bg-elevated">
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-primary-soft/60 text-primary">
                    <Tag className="size-8" aria-hidden="true" />
                  </div>
                )}
                <div className="absolute right-3 top-3">
                  <StatusBadge status={cat.isActive ? "Active" : "Inactive"} />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {cat.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted">
                    {cat.description || "No description"}
                  </p>
                </div>

                <div className="mt-auto flex justify-end gap-2 border-t border-border pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditTarget(cat);
                      setModalOpen(true);
                    }}
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(cat)}
                    className="text-danger hover:bg-danger/10"
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditTarget(null);
        }}
        title={editTarget ? `Edit ${editTarget.name}` : "Create Category"}
      >
        <CategoryModalForm
          key={editTarget?._id || "new-cat"}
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
        title={`Delete "${deleteTarget?.name || "category"}"?`}
        description="Categories that currently hold products cannot be deleted — deactivate them instead."
        confirmLabel="Delete Category"
      />
    </div>
  );
}
