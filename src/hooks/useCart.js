"use client";

import { createContext, useContext, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { ROLES } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import {
  addCartItem,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "@/services/cart.service";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

const CartConflictContext = createContext(null);

export function CartConflictProvider({ children }) {
  const queryClient = useQueryClient();
  const [pendingConflict, setPendingConflict] = useState(null);

  const replaceMutation = useMutation({
    mutationFn: ({ productId, quantity }) =>
      addCartItem({ productId, quantity, replaceStore: true }),
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(queryKeys.cart, updatedCart);
      toast.success(
        `Cart replaced with "${pendingConflict?.productName || "item"}"`
      );
      pendingConflict?.resolve?.(true);
      setPendingConflict(null);
    },
    onError: (err) => {
      toast.error(err?.message || "Could not replace cart");
      pendingConflict?.resolve?.(false);
      setPendingConflict(null);
    },
  });

  function requestStoreReplace({ productId, quantity, productName, currentStoreName, newStoreName }) {
    return new Promise((resolve) => {
      setPendingConflict({
        productId,
        quantity,
        productName,
        currentStoreName,
        newStoreName,
        resolve,
      });
    });
  }

  return (
    <CartConflictContext.Provider value={{ requestStoreReplace }}>
      {children}
      <ConfirmDialog
        open={Boolean(pendingConflict)}
        onClose={() => {
          pendingConflict?.resolve?.(false);
          setPendingConflict(null);
        }}
        onConfirm={() => {
          if (!pendingConflict) return;
          replaceMutation.mutate({
            productId: pendingConflict.productId,
            quantity: pendingConflict.quantity,
          });
        }}
        loading={replaceMutation.isPending}
        title="Start a cart from a new store?"
        description={
          pendingConflict?.currentStoreName
            ? `Your cart currently has items from ${pendingConflict.currentStoreName}. MeraMart orders are fulfilled by one store at a time. Replace your cart to add "${pendingConflict.productName}"${pendingConflict.newStoreName ? ` from ${pendingConflict.newStoreName}` : ""}?`
            : "Your cart has items from another store. MeraMart orders are fulfilled by one store at a time. Replace your current cart?"
        }
        confirmLabel="Replace Cart"
        cancelLabel="Keep Current Cart"
        variant="accent"
      />
    </CartConflictContext.Provider>
  );
}

export function useCart() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const conflictCtx = useContext(CartConflictContext);

  const user = session?.user;
  const isCustomer = user?.role === ROLES.CUSTOMER;

  const cartQuery = useQuery({
    queryKey: queryKeys.cart,
    queryFn: getCart,
    enabled: Boolean(isCustomer),
    staleTime: 20_000,
  });

  const addMutation = useMutation({
    mutationFn: ({ productId, quantity = 1, replaceStore = false }) =>
      addCartItem({ productId, quantity, replaceStore }),
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(queryKeys.cart, updatedCart);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ productId, quantity }) =>
      updateCartItem({ productId, quantity }),
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(queryKeys.cart, updatedCart);
    },
    onError: (err) => {
      toast.error(err?.message || "Could not update quantity");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId) => removeCartItem(productId),
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(queryKeys.cart, updatedCart);
      toast.success("Item removed from cart");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not remove item");
    },
  });

  const clearMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(queryKeys.cart, updatedCart);
      toast.success("Cart cleared");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not clear cart");
    },
  });

  async function addToCart(product, quantity = 1) {
    if (!user) {
      toast.error("Please sign in to add groceries to your cart.");
      router.push(`/login?redirect=${encodeURIComponent(pathname || "/")}`);
      return false;
    }

    if (user.role !== ROLES.CUSTOMER) {
      toast.error("Only customer accounts can add items to the cart.");
      return false;
    }

    const productId = String(product?._id || product?.id || "");
    if (!productId) return false;

    try {
      await addMutation.mutateAsync({ productId, quantity, replaceStore: false });
      toast.success(`Added ${product.name || "item"} to cart`);
      return true;
    } catch (err) {
      if (err?.status === 409 && conflictCtx?.requestStoreReplace) {
        return conflictCtx.requestStoreReplace({
          productId,
          quantity,
          productName: product?.name || "this item",
          currentStoreName: cartQuery.data?.store?.name,
          newStoreName: product?.store?.name,
        });
      }
      toast.error(err?.message || "Could not add item to cart");
      return false;
    }
  }

  return {
    cart: cartQuery.data,
    items: cartQuery.data?.items || [],
    store: cartQuery.data?.store || null,
    summary: cartQuery.data?.summary || {
      itemCount: 0,
      uniqueItems: 0,
      originalSubtotal: 0,
      productDiscount: 0,
      subtotal: 0,
      deliveryCharge: 0,
      freeDeliveryThreshold: 1000,
      total: 0,
    },
    itemCount: isCustomer ? cartQuery.data?.summary?.itemCount || 0 : 0,
    isLoading: isCustomer && cartQuery.isLoading,
    isError: isCustomer && cartQuery.isError,
    error: cartQuery.error,
    refetch: cartQuery.refetch,
    addToCart,
    updateQuantity: updateMutation.mutateAsync,
    removeItem: removeMutation.mutateAsync,
    clearAll: clearMutation.mutateAsync,
    isAdding: addMutation.isPending,
    isUpdating: updateMutation.isPending,
    isRemoving: removeMutation.isPending,
    isClearing: clearMutation.isPending,
  };
}
