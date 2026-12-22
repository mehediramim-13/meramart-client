"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BadgePercent } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import ProductCard from "@/components/product/ProductCard";
import ProductGrid, {
  ProductGridSkeleton,
} from "@/components/product/ProductGrid";
import { getProducts } from "@/services/catalog.service";
import { queryKeys } from "@/lib/query-keys";
import { getProductId } from "@/lib/format";

export default function SpecialOffers() {
  const params = { discounted: "true", sort: "discount", limit: 8 };
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.products(params),
    queryFn: () => getProducts(params),
  });

  const products = data?.products || [];

  return (
    <section className="section-y border-y border-border bg-elevated/55">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Limited Store Discounts"
          title="Active Discount Offers"
          description="Save on fresh produce and household essentials with direct store markdowns."
          action={
            <Button variant="accent" href="/shop?discounted=true">
              <span>Shop All Offers</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          }
        />

        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : isError ? (
          <ErrorState
            title="Could not load special offers"
            message={error?.message}
            onRetry={refetch}
          />
        ) : products.length === 0 ? (
          <EmptyState
            icon={BadgePercent}
            title="No discounted offers active right now"
            description="Browse the full shop for everyday fresh groceries from local partner stores."
            actionLabel="Go to Shop"
            actionHref="/shop"
          />
        ) : (
          <ProductGrid>
            {products.map((product, index) => (
              <ProductCard
                key={getProductId(product)}
                product={product}
                actionMode="shopNow"
                index={index}
              />
            ))}
          </ProductGrid>
        )}
      </div>
    </section>
  );
}
