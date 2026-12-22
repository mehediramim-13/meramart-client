import { apiFetch } from "@/lib/api";

export async function getProductReviews(productId, params = {}) {
  const { data, meta } = await apiFetch(`/products/${productId}/reviews`, {
    params,
  });
  return {
    reviews: Array.isArray(data) ? data : [],
    meta: meta || {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 1,
      ratingDistribution: [],
    },
  };
}

export async function createProductReview({ productId, rating, comment }) {
  const { data } = await apiFetch(`/products/${productId}/reviews`, {
    method: "POST",
    body: { rating, comment },
  });
  return data;
}
