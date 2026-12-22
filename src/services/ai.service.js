import { apiFetch } from "@/lib/api";

export async function sendAiChat({ message, history = [] }) {
  const { data } = await apiFetch("/ai/chat", {
    method: "POST",
    body: { message, history },
  });
  return {
    reply: data?.reply || "",
    products: Array.isArray(data?.products) ? data.products : [],
  };
}
