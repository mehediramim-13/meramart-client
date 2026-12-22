"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useShopFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(
    () => ({
      search: searchParams?.get("search") || "",
      category: searchParams?.get("category") || "",
      store: searchParams?.get("store") || "",
      minPrice: searchParams?.get("minPrice") || "",
      maxPrice: searchParams?.get("maxPrice") || "",
      inStock: searchParams?.get("inStock") || "",
      discounted: searchParams?.get("discounted") || "",
      featured: searchParams?.get("featured") || "",
      sort: searchParams?.get("sort") || "newest",
      page: Math.max(1, Number(searchParams?.get("page") || 1) || 1),
    }),
    [searchParams]
  );

  const updateFilters = useCallback(
    (patch, { resetPage = true } = {}) => {
      const next = new URLSearchParams(searchParams?.toString() || "");
      Object.entries(patch).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });

      if (resetPage && patch.page === undefined) {
        next.delete("page");
      }
      if (next.get("page") === "1") {
        next.delete("page");
      }
      if (next.get("sort") === "newest") {
        next.delete("sort");
      }

      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const clearFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search) count += 1;
    if (filters.category) count += 1;
    if (filters.store) count += 1;
    if (filters.minPrice || filters.maxPrice) count += 1;
    if (filters.inStock) count += 1;
    if (filters.discounted === "true") count += 1;
    if (filters.featured === "true") count += 1;
    return count;
  }, [filters]);

  return {
    filters,
    updateFilters,
    clearFilters,
    activeFilterCount,
  };
}
