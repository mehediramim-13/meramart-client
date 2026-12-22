import { apiFetch } from "@/lib/api";

export async function createCheckoutSession(orderId) {
  const { data } = await apiFetch("/payments/checkout-session", {
    method: "POST",
    body: { orderId },
  });
  return data;
}

export async function getPaymentSession(sessionId) {
  const { data } = await apiFetch(`/payments/session/${sessionId}`);
  return data;
}
