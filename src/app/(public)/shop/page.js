"use client";

import { Suspense, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Drawer from "@/components/ui/Drawer";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import ProductCard from "@/components/product/ProductCard";
import ProductGrid, {
  ProductGridSkeleton,
} from "@/components/product/ProductGrid";
import FilterPanel from "@/components/shop/FilterPanel";
import ActiveFilterChips from "@/components/shop/ActiveFilterChips";
import { useShopFilters } from "@/hooks/useShopFilters";
import {
  getCategories,
  getProducts,
  getStores,
} from "@/services/catalog.service";
import { SHOP_SORT_OPTIONS } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { getProductId } from "@/lib/format";

function ShopContent() {
  const { filters, updateFilters, clearFilters, activeFilterCount } =
    useShopFilters();
  const [searchDraft, setSearchDraft] = useState(filters.search);
  const [syncedSearch, setSyncedSearch] = useState(filters.search);
  const [sheetOpen, setSheetOpen] = useState(false);

  if (syncedSearch !== filters.search) {
    setSyncedSearch(filters.search);
    setSearchDraft(filters.search);
  }

  // Debounce typing into URL
  useEffect(() => {
    if (searchDraft === filters.search) return;
    const t = setTimeout(() => {
      updateFilters({ search: searchDraft.trim() });
    }, 360);
    return () => clearTimeout(t);
  }, [searchDraft, filters.search, updateFilters]);

  const queryParams = {
    search: filters.search || undefined,
    category: filters.category || undefined,
    store: filters.store || undefined,
    minPrice: filters.minPrice || undefined,
    maxPrice: filters.maxPrice || undefined,
    inStock: filters.inStock || undefined,
    discounted: filters.discounted || undefined,
    featured: filters.featured || undefined,
    sort: filters.sort || "newest",
    page: filters.page,
    limit: 12,
  };

  const categoriesQuery = useQuery({
    queryKey: queryKeys.categories,
    queryFn: getCategories,
  });

  const storesQuery = useQuery({
    queryKey: queryKeys.stores,
    queryFn: getStores,
  });

  const productsQuery = useQuery({
    queryKey: queryKeys.products(queryParams),
    queryFn: () => getProducts(queryParams),
    placeholderData: (prev) => prev,
  });

  const categories = categoriesQuery.data || [];
  const stores = storesQuery.data || [];
  const products = productsQuery.data?.products || [];
  const meta = productsQuery.data?.meta || { page: 1, total: 0, totalPages: 1 };

  return (
    <div className="container-page py-10 sm:py-14">
      <SectionHeading
        eyebrow="Fresh Local Catalogue"
        title="Shop Groceries"
        description="Search fresh produce, pantry staples, and store offers from verified neighbourhood markets."
      />

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <aside className="hidden rounded-2xl border border-border bg-surface p-5 shadow-soft lg:sticky lg:top-24 lg:col-span-3 lg:block">
          <FilterPanel
            key={`${filters.minPrice}-${filters.maxPrice}`}
            filters={filters}
            categories={categories}
            stores={stores}
            onUpdate={updateFilters}
            onClear={clearFilters}
            activeCount={activeFilterCount}
          />
        </aside>

        <div className="space-y-6 lg:col-span-9">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-soft sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
                placeholder="Search apples, rice, milk, olive oil..."
                aria-label="Search groceries"
                className="min-h-11 w-full rounded-xl border border-border bg-background pl-10 pr-10 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {searchDraft && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchDraft("");
                    updateFilters({ search: "" });
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-elevated hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="outline"
                onClick={() => setSheetOpen(true)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <Badge tone="accent" className="ml-0.5">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>

              <div className="min-w-48 flex-1 sm:flex-none">
                <Select
                  aria-label="Sort products"
                  icon={ArrowUpDown}
                  value={filters.sort}
                  onChange={(e) => updateFilters({ sort: e.target.value })}
                  options={SHOP_SORT_OPTIONS}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {productsQuery.isLoading ? (
                "Loading groceries..."
              ) : (
                <>
                  Showing{" "}
                  <span className="font-semibold text-foreground tabular-nums">
                    {products.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-foreground tabular-nums">
                    {meta.total}
                  </span>{" "}
                  products
                </>
              )}
            </p>
          </div>

          <ActiveFilterChips
            filters={filters}
            categories={categories}
            stores={stores}
            onUpdate={updateFilters}
            onClear={clearFilters}
          />

          {productsQuery.isLoading ? (
            <ProductGridSkeleton
              count={8}
              className="md:grid-cols-2 xl:grid-cols-3"
            />
          ) : productsQuery.isError ? (
            <ErrorState
              title="Could not load products"
              message={productsQuery.error?.message}
              onRetry={productsQuery.refetch}
            />
          ) : products.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No matching groceries found"
              description="Try widening your price range, switching categories, or clearing your search keywords."
              actionLabel={
                activeFilterCount > 0 ? "Clear All Filters" : undefined
              }
              onAction={activeFilterCount > 0 ? clearFilters : undefined}
            />
          ) : (
            <>
              <ProductGrid className="md:grid-cols-2 xl:grid-cols-3">
                {products.map((product, index) => (
                  <ProductCard
                    key={getProductId(product)}
                    product={product}
                    actionMode="viewDetails"
                    index={index}
                  />
                ))}
              </ProductGrid>

              <Pagination
                page={meta.page}
                totalPages={meta.totalPages}
                onPageChange={(nextPage) => {
                  updateFilters({ page: nextPage }, { resetPage: false });
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="pt-4"
              />
            </>
          )}
        </div>
      </div>

      <Drawer
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        side="bottom"
        title="Filter Groceries"
        footer={
          <Button
            variant="primary"
            fullWidth
            onClick={() => setSheetOpen(false)}
          >
            Show {meta.total} Results
          </Button>
        }
      >
        <FilterPanel
          key={`sheet-${filters.minPrice}-${filters.maxPrice}`}
          filters={filters}
          categories={categories}
          stores={stores}
          onUpdate={updateFilters}
          onClear={clearFilters}
          activeCount={activeFilterCount}
        />
      </Drawer>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-12">
          <ProductGridSkeleton count={8} />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
