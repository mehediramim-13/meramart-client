"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ShoppingBasket } from "lucide-react";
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

export default function FeaturedProducts() {
  const params = { sort: "rating", limit: 8, inStock: "true" };
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.products(params),
    queryFn: () => getProducts(params),
  });

  const products = data?.products || [];

  return (
    <section className="section-y">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Fresh Picks"
          title="Featured Products"
          description="Top-rated neighbourhood groceries stocked fresh and ready for fast delivery."
          action={
            <Button variant="outline" href="/shop">
              <span>Browse All</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          }
        />

        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : isError ? (
          <ErrorState
            title="Could not load featured products"
            message={error?.message}
            onRetry={refetch}
          />
        ) : products.length === 0 ? (
          <EmptyState
            icon={ShoppingBasket}
            title="No featured groceries yet"
            description="Products from our partner stores will appear here as soon as they are stocked."
            actionLabel="Explore Shop"
            actionHref="/shop"
          />
        ) : (
          <ProductGrid>
            {products.map((product, index) => (
              <ProductCard
                key={getProductId(product)}
                product={product}
                actionMode="addToCart"
                index={index}
              />
            ))}
          </ProductGrid>
        )}
      </div>
    </section>
  );
}
