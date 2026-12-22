import { apiFetch } from "@/lib/api";

export async function getAdminOverview() {
  const { data } = await apiFetch("/admin/overview");
  return data;
}

export async function getAdminUsers(params = {}) {
  const { data, meta } = await apiFetch("/admin/users", { params });
  return {
    users: Array.isArray(data) ? data : [],
    meta: meta || { page: 1, limit: 20, total: 0, totalPages: 1 },
  };
}

export async function getAdminManagers() {
  const { data } = await apiFetch("/admin/managers");
  return Array.isArray(data) ? data : [];
}

export async function updateUserStatus({ id, isActive }) {
  const { data } = await apiFetch(`/admin/users/${id}/status`, {
    method: "PATCH",
    body: { isActive },
  });
  return data;
}

export async function getAdminStores(params = {}) {
  const { data, meta } = await apiFetch("/admin/stores", { params });
  return {
    stores: Array.isArray(data) ? data : [],
    meta: meta || { page: 1, limit: 20, total: 0, totalPages: 1 },
  };
}

export async function createAdminStore(payload) {
  const { data } = await apiFetch("/admin/stores", {
    method: "POST",
    body: payload,
  });
  return data;
}

export async function updateAdminStore({ id, payload }) {
  const { data } = await apiFetch(`/admin/stores/${id}`, {
    method: "PATCH",
    body: payload,
  });
  return data;
}

export async function deleteAdminStore(id) {
  const { data } = await apiFetch(`/admin/stores/${id}`, {
    method: "DELETE",
  });
  return data;
}

export async function getAdminCategories() {
  const { data } = await apiFetch("/admin/categories");
  return Array.isArray(data) ? data : [];
}

export async function createAdminCategory(payload) {
  const { data } = await apiFetch("/admin/categories", {
    method: "POST",
    body: payload,
  });
  return data;
}

export async function updateAdminCategory({ id, payload }) {
  const { data } = await apiFetch(`/admin/categories/${id}`, {
    method: "PATCH",
    body: payload,
  });
  return data;
}

export async function deleteAdminCategory(id) {
  const { data } = await apiFetch(`/admin/categories/${id}`, {
    method: "DELETE",
  });
  return data;
}

export async function getAdminCoupons() {
  const { data } = await apiFetch("/admin/coupons");
  return Array.isArray(data) ? data : [];
}

export async function createAdminCoupon(payload) {
  const { data } = await apiFetch("/admin/coupons", {
    method: "POST",
    body: payload,
  });
  return data;
}

export async function updateAdminCoupon({ id, payload }) {
  const { data } = await apiFetch(`/admin/coupons/${id}`, {
    method: "PATCH",
    body: payload,
  });
  return data;
}

export async function deleteAdminCoupon(id) {
  const { data } = await apiFetch(`/admin/coupons/${id}`, {
    method: "DELETE",
  });
  return data;
}

export async function getAdminTransactions(params = {}) {
  const { data, meta } = await apiFetch("/admin/transactions", { params });
  return {
    transactions: Array.isArray(data) ? data : [],
    meta: meta || { page: 1, limit: 20, total: 0, totalPages: 1 },
  };
}
