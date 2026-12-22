import { cn } from "@/lib/cn";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function ProductGrid({ children, className }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8, className }) {
  return (
    <ProductGrid className={className}>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </ProductGrid>
  );
}
