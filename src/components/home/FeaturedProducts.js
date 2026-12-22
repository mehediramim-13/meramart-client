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
import { getFeaturedProducts } from "@/services/catalog.service";
import { queryKeys } from "@/lib/query-keys";
import { getProductId } from "@/lib/format";

export default function FeaturedProducts() {
  const { data: products = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.featuredProducts(8),
    queryFn: () => getFeaturedProducts(8),
  });

  return (
    <section className="section-y">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Fresh Picks"
          title="Featured Products"
          description="Handpicked featured groceries stocked fresh by trusted neighbourhood stores."
          action={
            <Button variant="outline" href="/shop?featured=true">
              <span>View Featured</span>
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
            description="Featured items selected by our partner stores will appear here."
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
