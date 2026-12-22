import { apiFetch } from "@/lib/api";

export async function getCart() {
  const { data } = await apiFetch("/cart");
  return (
    data || {
      store: null,
      items: [],
      summary: {
        itemCount: 0,
        uniqueItems: 0,
        originalSubtotal: 0,
        productDiscount: 0,
        subtotal: 0,
        deliveryCharge: 0,
        freeDeliveryThreshold: 1000,
        total: 0,
      },
    }
  );
}

export async function addCartItem({ productId, quantity = 1, replaceStore = false }) {
  const { data } = await apiFetch("/cart/items", {
    method: "POST",
    body: { productId, quantity, replaceStore },
  });
  return data;
}

export async function updateCartItem({ productId, quantity }) {
  const { data } = await apiFetch(`/cart/items/${productId}`, {
    method: "PATCH",
    body: { quantity },
  });
  return data;
}

export async function removeCartItem(productId) {
  const { data } = await apiFetch(`/cart/items/${productId}`, {
    method: "DELETE",
  });
  return data;
}

export async function clearCart() {
  const { data } = await apiFetch("/cart", { method: "DELETE" });
  return data;
}
