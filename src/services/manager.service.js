import { apiFetch } from "@/lib/api";

export async function getManagerOverview() {
  const { data } = await apiFetch("/manager/overview");
  return data;
}

export async function getManagerProducts(params = {}) {
  const { data, meta } = await apiFetch("/manager/products", { params });
  return {
    products: Array.isArray(data) ? data : [],
    meta: meta || { page: 1, limit: 20, total: 0, totalPages: 1 },
  };
}

export async function createManagerProduct(payload) {
  const { data } = await apiFetch("/manager/products", {
    method: "POST",
    body: payload,
  });
  return data;
}

export async function updateManagerProduct({ id, payload }) {
  const { data } = await apiFetch(`/manager/products/${id}`, {
    method: "PATCH",
    body: payload,
  });
  return data;
}

export async function deleteManagerProduct(id) {
  const { data } = await apiFetch(`/manager/products/${id}`, {
    method: "DELETE",
  });
  return data;
}

export async function getManagerOrders(params = {}) {
  const { data, meta } = await apiFetch("/manager/orders", { params });
  return {
    orders: Array.isArray(data) ? data : [],
    meta: meta || { page: 1, limit: 20, total: 0, totalPages: 1 },
  };
}

export async function updateManagerOrderStatus({ id, orderStatus, note = "" }) {
  const { data } = await apiFetch(`/manager/orders/${id}/status`, {
    method: "PATCH",
    body: { orderStatus, note },
  });
  return data;
}
