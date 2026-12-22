"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Store, Tag } from "lucide-react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import ImageUpload from "@/components/ui/ImageUpload";
import Button from "@/components/ui/Button";
import { getCategories } from "@/services/catalog.service";
import { queryKeys } from "@/lib/query-keys";
import { productFormSchema } from "@/lib/validators";

export default function ProductForm({
  storeName = "",
  initialValues,
  submitLabel = "Save Product",
  onSubmit,
  onCancel,
}) {
  const categoriesQuery = useQuery({
    queryKey: queryKeys.categories,
    queryFn: getCategories,
  });

  const categories = categoriesQuery.data || [];

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      category:
        initialValues?.category?._id || initialValues?.category || "",
      name: initialValues?.name || "",
      description: initialValues?.description || "",
      image: initialValues?.image || "",
      unit: initialValues?.unit || "",
      price: initialValues?.price ?? "",
      discountPrice: initialValues?.discountPrice ?? "",
      stock: initialValues?.stock ?? 0,
      isFeatured: initialValues?.isFeatured ?? false,
      isActive: initialValues?.isActive ?? true,
    },
  });

  useEffect(() => {
    if (!initialValues) return;
    reset({
      category:
        initialValues?.category?._id || initialValues?.category || "",
      name: initialValues?.name || "",
      description: initialValues?.description || "",
      image: initialValues?.image || "",
      unit: initialValues?.unit || "",
      price: initialValues?.price ?? "",
      discountPrice: initialValues?.discountPrice ?? "",
      stock: initialValues?.stock ?? 0,
      isFeatured: initialValues?.isFeatured ?? false,
      isActive: initialValues?.isActive ?? true,
    });
  }, [initialValues, reset]);

  const imageValue = useWatch({ control, name: "image" }) || "";

  async function handleFormSubmit(values) {
    await onSubmit?.({
      category: values.category,
      name: values.name,
      description: values.description,
      image: values.image,
      unit: values.unit,
      price: Number(values.price),
      discountPrice:
        values.discountPrice === null || values.discountPrice === ""
          ? null
          : Number(values.discountPrice),
      stock: Number(values.stock),
      isFeatured: Boolean(values.isFeatured),
      isActive: Boolean(values.isActive),
    });
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="space-y-6"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <ImageUpload
            label="Product Image"
            folder="products"
            required
            value={imageValue}
            onChange={(url) =>
              setValue("image", url, { shouldValidate: true })
            }
            error={errors.image?.message}
          />
          <Input
            label="Or paste image URL"
            placeholder="https://..."
            error={errors.image?.message}
            {...register("image")}
          />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Assigned Store"
              icon={Store}
              value={storeName || "Your Assigned Store"}
              readOnly
              disabled
              hint="Products are automatically linked to your store."
            />
            <Select
              label="Category"
              icon={Tag}
              required
              placeholder={
                categoriesQuery.isLoading
                  ? "Loading categories..."
                  : "Select category"
              }
              options={categories.map((c) => ({
                value: String(c._id),
                label: c.name,
              }))}
              error={errors.category?.message}
              {...register("category")}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Product name"
              placeholder="e.g. Organic Red Tomatoes"
              required
              className="sm:col-span-2"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Unit"
              placeholder="e.g. 1 kg, 500 ml"
              required
              error={errors.unit?.message}
              {...register("unit")}
            />
          </div>

          <Textarea
            label="Description"
            rows={4}
            placeholder="Describe freshness, origin, storage tips..."
            required
            error={errors.description?.message}
            {...register("description")}
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Regular Price (৳)"
              type="number"
              step="0.01"
              min="1"
              placeholder="120"
              required
              error={errors.price?.message}
              {...register("price")}
            />
            <Input
              label="Discount Price (৳)"
              type="number"
              step="0.01"
              min="1"
              placeholder="Optional"
              error={errors.discountPrice?.message}
              {...register("discountPrice")}
            />
            <Input
              label="Stock Quantity"
              type="number"
              min="0"
              step="1"
              placeholder="25"
              required
              error={errors.stock?.message}
              {...register("stock")}
            />
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                {...register("isFeatured")}
              />
              <span>Mark as Featured Product</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                {...register("isActive")}
              />
              <span>Active and visible in public shop</span>
            </label>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" size="lg" loading={isSubmitting}>
          <CheckCircle2 className="size-4" aria-hidden="true" />
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
