"use client";

import { useState } from "react";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageSquarePlus, Star } from "lucide-react";
import toast from "react-hot-toast";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import Pagination from "@/components/ui/Pagination";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useSession } from "@/lib/auth-client";
import { ROLES } from "@/lib/constants";
import { formatDate, getInitials } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import {
  createProductReview,
  getProductReviews,
} from "@/services/reviews.service";
import { cn } from "@/lib/cn";

function StarRow({ rating = 0, size = "sm" }) {
  const s = size === "lg" ? "size-5" : "size-4";
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            s,
            star <= Math.round(rating)
              ? "fill-accent text-accent"
              : "text-border-strong"
          )}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default function ProductReviews({ productId, ratingAvg = 0, ratingCount = 0 }) {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [serverNote, setServerNote] = useState("");

  const isCustomer = session?.user?.role === ROLES.CUSTOMER;

  const reviewsQuery = useQuery({
    queryKey: queryKeys.productReviews(productId, page),
    queryFn: () => getProductReviews(productId, { page, limit: 6 }),
    enabled: Boolean(productId),
  });

  const submitMutation = useMutation({
    mutationFn: () =>
      createProductReview({ productId, rating, comment: comment.trim() }),
    onSuccess: () => {
      toast.success("Thank you for your review!");
      setComment("");
      setRating(5);
      setServerNote("");
      queryClient.invalidateQueries({
        queryKey: queryKeys.product(productId),
      });
      queryClient.invalidateQueries({
        queryKey: ["product-reviews", String(productId)],
      });
    },
    onError: (err) => {
      const msg = err?.message || "Could not submit review";
      setServerNote(msg);
      toast.error(msg);
    },
  });

  const reviews = reviewsQuery.data?.reviews || [];
  const meta = reviewsQuery.data?.meta || {
    page: 1,
    total: ratingCount,
    totalPages: 1,
    ratingDistribution: [],
  };

  const distMap = new Map(
    (meta.ratingDistribution || []).map((entry) => [entry.rating, entry.count])
  );
  const totalForBars = Math.max(meta.total || ratingCount || 0, 1);

  return (
    <section aria-labelledby="reviews-heading" className="space-y-6">
      <h2 id="reviews-heading" className="text-display-md text-foreground">
        Customer Reviews
      </h2>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="font-display text-5xl font-bold text-foreground tabular-nums">
                {Number(ratingAvg || 0).toFixed(1)}
              </div>
              <div className="space-y-1">
                <StarRow rating={ratingAvg} size="lg" />
                <p className="text-xs font-medium text-muted tabular-nums">
                  Based on {meta.total ?? ratingCount} verified{" "}
                  {(meta.total ?? ratingCount) === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = distMap.get(star) || 0;
                const pct = Math.round((count / totalForBars) * 100);
                return (
                  <div key={star} className="flex items-center gap-2.5 text-xs">
                    <span className="w-8 font-semibold text-foreground tabular-nums">
                      {star}★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-elevated">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-300"
                        style={{ width: `${count > 0 ? pct : 0}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-muted tabular-nums">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>

            {isCustomer && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitMutation.mutate();
                }}
                className="space-y-4 border-t border-border pt-5"
              >
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">
                    Write a verified review
                  </p>
                  <p className="text-xs text-muted">
                    Available once you have a delivered order containing this item.
                  </p>
                </div>

                <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`${star} star${star === 1 ? "" : "s"}`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        className="inline-flex size-10 items-center justify-center rounded-xl transition-transform hover:scale-110"
                      >
                        <Star
                          className={cn(
                            "size-6",
                            active
                              ? "fill-accent text-accent"
                              : "text-border-strong"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>

                <Textarea
                  label="Your review (optional)"
                  rows={3}
                  placeholder="How was the freshness, packaging, and quality?"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />

                {serverNote && (
                  <p className="rounded-xl border border-accent/30 bg-accent-soft px-3 py-2 text-xs font-medium text-accent-text">
                    {serverNote}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={submitMutation.isPending}
                >
                  <MessageSquarePlus className="size-4" aria-hidden="true" />
                  Submit Review
                </Button>
              </form>
            )}
          </div>
        </Card>

        <div className="space-y-4 lg:col-span-8">
          {reviewsQuery.isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((k) => (
                <Skeleton key={k} className="h-32 w-full rounded-2xl" />
              ))}
            </div>
          ) : reviewsQuery.isError ? (
            <ErrorState
              title="Could not load reviews"
              message={reviewsQuery.error?.message}
              onRetry={reviewsQuery.refetch}
            />
          ) : reviews.length === 0 ? (
            <EmptyState
              icon={Star}
              title="No reviews yet"
              description="Verified buyers who receive this product can leave the first review."
            />
          ) : (
            <>
              <div className="space-y-4">
                {reviews.map((review) => {
                  const reviewer = review.customer || {};
                  return (
                    <Card key={String(review._id)} className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {reviewer.image ? (
                            <Image
                              src={reviewer.image}
                              alt={reviewer.name || "Customer"}
                              width={40}
                              height={40}
                              unoptimized
                              className="size-10 rounded-full object-cover ring-2 ring-primary/20"
                            />
                          ) : (
                            <span className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                              {getInitials(reviewer.name)}
                            </span>
                          )}
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {reviewer.name || "Verified Buyer"}
                            </p>
                            <p className="text-xs text-muted">
                              {formatDate(review.createdAt)}
                            </p>
                          </div>
                        </div>
                        <StarRow rating={review.rating} />
                      </div>
                      {review.comment && (
                        <p className="text-sm leading-relaxed text-foreground/90">
                          {review.comment}
                        </p>
                      )}
                    </Card>
                  );
                })}
              </div>

              <Pagination
                page={meta.page}
                totalPages={meta.totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
