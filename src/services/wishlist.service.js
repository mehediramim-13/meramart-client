import { apiFetch } from "@/lib/api";

export async function getWishlist() {
  const { data } = await apiFetch("/wishlist");
  return data || { products: [], count: 0 };
}

export async function addToWishlist(productId) {
  const { data } = await apiFetch("/wishlist", {
    method: "POST",
    body: { productId },
  });
  return data;
}

export async function removeFromWishlist(productId) {
  const { data } = await apiFetch(`/wishlist/${productId}`, {
    method: "DELETE",
  });
  return data;
}
