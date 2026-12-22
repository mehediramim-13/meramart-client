import { apiFetch } from "@/lib/api";

export async function validateCoupon({ code, subtotal }) {
  const { data } = await apiFetch("/coupons/validate", {
    method: "POST",
    body: subtotal !== undefined ? { code, subtotal } : { code },
  });
  return data;
}
