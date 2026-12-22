import { apiFetch } from "@/lib/api";

export async function getStores() {
  const { data } = await apiFetch("/stores");
  return Array.isArray(data) ? data : [];
}

export async function getCategories() {
  const { data } = await apiFetch("/categories");
  return Array.isArray(data) ? data : [];
}

export async function getProducts(params = {}) {
  const { data, meta } = await apiFetch("/products", { params });
  return {
    products: Array.isArray(data) ? data : [],
    meta: meta || { page: 1, limit: 12, total: 0, totalPages: 1 },
  };
}

export async function getProductById(id) {
  const { data } = await apiFetch(`/products/${id}`);
  return data;
}
