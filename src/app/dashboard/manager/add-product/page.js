"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Store } from "lucide-react";
import toast from "react-hot-toast";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import Skeleton from "@/components/ui/Skeleton";
import ProductForm from "@/components/dashboard/manager/ProductForm";
import {
  createManagerProduct,
  getManagerOverview,
} from "@/services/manager.service";
import { queryKeys } from "@/lib/query-keys";

export default function ManagerAddProductPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const overviewQuery = useQuery({
    queryKey: queryKeys.managerOverview,
    queryFn: getManagerOverview,
  });

  const createMutation = useMutation({
    mutationFn: createManagerProduct,
    onSuccess: () => {
      toast.success("Product added to your store!");
      queryClient.invalidateQueries({ queryKey: ["manager"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      router.push("/dashboard/manager/store");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not create product");
    },
  });

  if (overviewQuery.isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-[480px] w-full rounded-2xl" />
      </div>
    );
  }

  if (overviewQuery.isError) {
    return (
      <EmptyState
        icon={Store}
        title="No active store assigned"
        description={
          overviewQuery.error?.message ||
          "An administrator must assign an active store to your account before you can add products."
        }
        actionLabel="Back to Overview"
        actionHref="/dashboard/manager"
      />
    );
  }

  const storeName = overviewQuery.data?.store?.name || "";

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow={storeName || "New Listing"}
        title="Add New Product"
        description="Upload a product photo, set fair pricing and stock, and publish directly to your MeraMart storefront."
        size="md"
      />

      <Card>
        <ProductForm
          storeName={storeName}
          submitLabel="Publish Product"
          onCancel={() => router.push("/dashboard/manager/store")}
          onSubmit={async (payload) => {
            await createMutation.mutateAsync(payload);
          }}
        />
      </Card>
    </div>
  );
}
