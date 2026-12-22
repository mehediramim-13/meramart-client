"use client";

import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { ROLES } from "@/lib/constants";
import { getProductId } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "@/services/wishlist.service";

export function useWishlist() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();

  const user = session?.user;
  const isCustomer = user?.role === ROLES.CUSTOMER;

  const wishlistQuery = useQuery({
    queryKey: queryKeys.wishlist,
    queryFn: getWishlist,
    enabled: Boolean(isCustomer),
    staleTime: 30_000,
  });

  const wishlistedIds = useMemo(() => {
    const list = wishlistQuery.data?.products || [];
    return new Set(list.map((p) => getProductId(p)));
  }, [wishlistQuery.data?.products]);

  const addMutation = useMutation({
    mutationFn: addToWishlist,
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.wishlist, updated);
      toast.success("Saved to wishlist");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not save to wishlist");
    },
  });

  const removeMutation = useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.wishlist, updated);
      toast.success("Removed from wishlist");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not remove from wishlist");
    },
  });

  async function toggleWishlist(product) {
    if (!user) {
      toast.error("Please sign in to save favourites.");
      router.push(`/login?redirect=${encodeURIComponent(pathname || "/")}`);
      return false;
    }

    if (user.role !== ROLES.CUSTOMER) {
      toast.error("Only customer accounts can use the wishlist.");
      return false;
    }

    const id = getProductId(product);
    if (!id) return false;

    if (wishlistedIds.has(id)) {
      await removeMutation.mutateAsync(id);
      return false;
    }
    await addMutation.mutateAsync(id);
    return true;
  }

  return {
    products: wishlistQuery.data?.products || [],
    count: wishlistQuery.data?.count || 0,
    isLoading: isCustomer && wishlistQuery.isLoading,
    isError: isCustomer && wishlistQuery.isError,
    error: wishlistQuery.error,
    refetch: wishlistQuery.refetch,
    isWishlisted: (productOrId) => {
      const id =
        typeof productOrId === "string"
          ? productOrId
          : getProductId(productOrId);
      return wishlistedIds.has(id);
    },
    toggleWishlist,
    removeItem: removeMutation.mutateAsync,
    isBusy: addMutation.isPending || removeMutation.isPending,
    canWishlist: !user || isCustomer,
  };
}
