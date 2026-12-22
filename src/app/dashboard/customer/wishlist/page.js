"use client";

import { Heart } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import ProductCard from "@/components/product/ProductCard";
import ProductGrid, {
  ProductGridSkeleton,
} from "@/components/product/ProductGrid";
import { useWishlist } from "@/hooks/useWishlist";
import { getProductId } from "@/lib/format";

export default function CustomerWishlistPage() {
  const { products, isLoading, isError, error, refetch } = useWishlist();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Saved Favourites"
        title="My Wishlist"
        description="Keep your favourite neighbourhood groceries handy and move them to your cart in one click."
        size="md"
      />

      {isLoading ? (
        <ProductGridSkeleton count={4} />
      ) : isError ? (
        <ErrorState
          title="Could not load your wishlist"
          message={error?.message}
          onRetry={refetch}
        />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Tap the heart icon on any grocery item to save it here for later."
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
  );
}
