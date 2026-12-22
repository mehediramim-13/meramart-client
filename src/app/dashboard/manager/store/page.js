"use client";

import { useState } from "react";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Boxes,
  Pencil,
  PlusCircle,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Pagination from "@/components/ui/Pagination";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import ProductForm from "@/components/dashboard/manager/ProductForm";
import {
  deleteManagerProduct,
  getManagerOverview,
  getManagerProducts,
  updateManagerProduct,
} from "@/services/manager.service";
import { queryKeys } from "@/lib/query-keys";
import { formatBDT, hasProductDiscount } from "@/lib/format";

export default function ManagerStorePage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("");
  const [featuredFilter, setFeaturedFilter] = useState("");
  const [page, setPage] = useState(1);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [togglingFeaturedId, setTogglingFeaturedId] = useState(null);

  const overviewQuery = useQuery({
    queryKey: queryKeys.managerOverview,
    queryFn: getManagerOverview,
  });

  const params = {
    search: search.trim() || undefined,
    inStock: stockFilter || undefined,
    featured: featuredFilter || undefined,
    page,
    limit: 12,
  };

  const productsQuery = useQuery({
    queryKey: queryKeys.managerProducts(params),
    queryFn: () => getManagerProducts(params),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateManagerProduct({ id, payload }),
    onSuccess: () => {
      toast.success("Product updated");
      setEditTarget(null);
      queryClient.invalidateQueries({ queryKey: ["manager"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not update product");
    },
  });

  const toggleFeaturedMutation = useMutation({
    mutationFn: ({ id, isFeatured }) =>
      updateManagerProduct({ id, payload: { isFeatured } }),
    onSuccess: (updated) => {
      toast.success(
        updated?.isFeatured
          ? "Marked as featured product"
          : "Removed from featured products"
      );
      queryClient.invalidateQueries({ queryKey: ["manager"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not update featured status");
    },
    onSettled: () => setTogglingFeaturedId(null),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteManagerProduct(id),
    onSuccess: (res) => {
      toast.success(
        res?.mode === "soft"
          ? "Product deactivated (preserved for past orders)"
          : "Product deleted"
      );
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ["manager"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not delete product");
    },
  });

  const products = productsQuery.data?.products || [];
  const meta = productsQuery.data?.meta || { page: 1, totalPages: 1, total: 0 };
  const storeName = overviewQuery.data?.store?.name || "";

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow={storeName || "Inventory"}
        title="My Store Products"
        description="Edit prices, update stock counts, or manage active listings for your store."
        size="md"
        action={
          <Button href="/dashboard/manager/add-product" variant="primary">
            <PlusCircle className="size-4" aria-hidden="true" />
            Add Product
          </Button>
        }
      />

      <Card className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          icon={Search}
          placeholder="Search your products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1"
        />
        <Select
          aria-label="Filter by stock"
          value={stockFilter}
          onChange={(e) => {
            setStockFilter(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All Stock Levels" },
            { value: "true", label: "In Stock Only" },
            { value: "false", label: "Out of Stock" },
          ]}
          className="sm:w-48"
        />
        <Select
          aria-label="Filter by featured"
          value={featuredFilter}
          onChange={(e) => {
            setFeaturedFilter(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All Products" },
            { value: "true", label: "Featured Only" },
            { value: "false", label: "Non-Featured" },
          ]}
          className="sm:w-44"
        />
      </Card>

      {productsQuery.isLoading ? (
        <TableRowSkeleton cols={5} rows={6} />
      ) : productsQuery.isError ? (
        <ErrorState
          title="Could not load store products"
          message={productsQuery.error?.message}
          onRetry={productsQuery.refetch}
        />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Boxes}
          title="No products found"
          description="Add your first grocery product or adjust your search filter."
          actionLabel="Add Product"
          actionHref="/dashboard/manager/add-product"
        />
      ) : (
        <>
          <Card padded={false} className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-elevated/60 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Stock</th>
                  <th className="px-4 py-3.5">Featured</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map((p) => {
                  const id = String(p._id);
                  const stockState =
                    p.stock === 0
                      ? "Out of Stock"
                      : p.stock <= 5
                        ? "Low Stock"
                        : "In Stock";
                  const disc = hasProductDiscount(p);
                  return (
                    <tr
                      key={id}
                      className="transition-colors hover:bg-elevated/40"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border bg-elevated">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="48px"
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="max-w-xs truncate font-semibold text-foreground">
                              {p.name}
                            </p>
                            <p className="text-xs text-muted">{p.unit}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-muted">
                        {p.category?.name || "—"}
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">
                        <span className="font-bold text-foreground">
                          {formatBDT(disc ? p.discountPrice : p.price)}
                        </span>
                        {disc && (
                          <span className="ml-1.5 text-xs text-muted line-through">
                            {formatBDT(p.price)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold tabular-nums">
                            {p.stock}
                          </span>
                          <StatusBadge status={stockState} />
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          disabled={togglingFeaturedId === id}
                          onClick={() => {
                            setTogglingFeaturedId(id);
                            toggleFeaturedMutation.mutate({
                              id,
                              isFeatured: !p.isFeatured,
                            });
                          }}
                          aria-label={
                            p.isFeatured
                              ? `Unfeature ${p.name}`
                              : `Feature ${p.name}`
                          }
                          aria-pressed={Boolean(p.isFeatured)}
                          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors disabled:opacity-50 ${
                            p.isFeatured
                              ? "border-accent/40 bg-accent-soft text-accent-text"
                              : "border-border bg-elevated text-muted hover:border-accent/40 hover:text-foreground"
                          }`}
                        >
                          <Star
                            className={`size-3.5 ${p.isFeatured ? "fill-current" : ""}`}
                            aria-hidden="true"
                          />
                          <span>{p.isFeatured ? "Featured" : "Standard"}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge
                          status={p.isActive ? "Active" : "Inactive"}
                        />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditTarget(p)}
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteTarget(p)}
                            className="text-danger hover:bg-danger/10"
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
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
            {products.map((p) => {
              const disc = hasProductDiscount(p);
              return (
                <Card key={String(p._id)} className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-elevated">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="64px"
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-semibold text-foreground">
                        {p.name}
                      </p>
                      <p className="text-xs text-muted">
                        {p.category?.name} &middot; {p.unit}
                      </p>
                      <p className="mt-1 font-bold text-primary tabular-nums">
                        {formatBDT(disc ? p.discountPrice : p.price)}
                        {disc && (
                          <span className="ml-1.5 text-xs font-normal text-muted line-through">
                            {formatBDT(p.price)}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                    <div className="flex items-center gap-2">
                      <StatusBadge
                        status={
                          p.stock === 0
                            ? "Out of Stock"
                            : p.stock <= 5
                              ? "Low Stock"
                              : "In Stock"
                        }
                      />
                      <button
                        type="button"
                        disabled={togglingFeaturedId === String(p._id)}
                        onClick={() => {
                          const pid = String(p._id);
                          setTogglingFeaturedId(pid);
                          toggleFeaturedMutation.mutate({
                            id: pid,
                            isFeatured: !p.isFeatured,
                          });
                        }}
                        className={`inline-flex min-h-8 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold ${
                          p.isFeatured
                            ? "border-accent/40 bg-accent-soft text-accent-text"
                            : "border-border bg-elevated text-muted"
                        }`}
                      >
                        <Star
                          className={`size-3 ${p.isFeatured ? "fill-current" : ""}`}
                          aria-hidden="true"
                        />
                        {p.isFeatured ? "Featured" : "Feature"}
                      </button>
                      <span className="text-xs text-muted tabular-nums">
                        Qty: {p.stock}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditTarget(p)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => setDeleteTarget(p)}
                      >
                        Delete
                      </Button>
                    </div>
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

      <Modal
        open={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        title={`Edit ${editTarget?.name || "Product"}`}
        size="xl"
      >
        {editTarget && (
          <ProductForm
            key={String(editTarget._id)}
            storeName={storeName}
            initialValues={editTarget}
            submitLabel="Update Product"
            onCancel={() => setEditTarget(null)}
            onSubmit={async (payload) => {
              await updateMutation.mutateAsync({
                id: String(editTarget._id),
                payload,
              });
            }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteMutation.mutate(String(deleteTarget._id));
        }}
        loading={deleteMutation.isPending}
        title={`Delete "${deleteTarget?.name || "product"}"?`}
        description="Products without order history are permanently deleted. Products referenced in past orders will be safely deactivated."
        confirmLabel="Delete Product"
      />
    </div>
  );
}
