import { apiFetch } from "@/lib/api";

export async function createOrder(payload) {
  const { data } = await apiFetch("/orders", {
    method: "POST",
    body: payload,
  });
  return data;
}

export async function getMyOrders(params = {}) {
  const { data, meta } = await apiFetch("/orders/my", { params });
  return {
    orders: Array.isArray(data) ? data : [],
    meta: meta || {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 1,
      stats: {
        totalOrders: 0,
        totalSpent: 0,
        deliveredOrders: 0,
        activeOrders: 0,
        statusBreakdown: [],
      },
    },
  };
}

export async function getOrderById(id) {
  const { data } = await apiFetch(`/orders/${id}`);
  return data;
}

export async function cancelOrder({ id, reason = "Cancelled by customer" }) {
  const { data } = await apiFetch(`/orders/${id}/cancel`, {
    method: "PATCH",
    body: { reason },
  });
  return data;
}
