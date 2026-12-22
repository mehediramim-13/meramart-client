"use client";

import { X } from "lucide-react";
import { formatBDT } from "@/lib/format";

export default function ActiveFilterChips({
  filters,
  categories = [],
  stores = [],
  onUpdate,
  onClear,
}) {
  const chips = [];

  if (filters.search) {
    chips.push({
      key: "search",
      label: `Search: "${filters.search}"`,
      onRemove: () => onUpdate({ search: "" }),
    });
  }

  if (filters.category) {
    const cat = categories.find(
      (c) => c.slug === filters.category || String(c._id) === filters.category
    );
    chips.push({
      key: "category",
      label: `Category: ${cat?.name || filters.category}`,
      onRemove: () => onUpdate({ category: "" }),
    });
  }

  if (filters.store) {
    const store = stores.find(
      (s) => s.slug === filters.store || String(s._id) === filters.store
    );
    chips.push({
      key: "store",
      label: `Store: ${store?.name || filters.store}`,
      onRemove: () => onUpdate({ store: "" }),
    });
  }

  if (filters.minPrice || filters.maxPrice) {
    const rangeLabel =
      filters.minPrice && filters.maxPrice
        ? `${formatBDT(filters.minPrice)} – ${formatBDT(filters.maxPrice)}`
        : filters.minPrice
          ? `From ${formatBDT(filters.minPrice)}`
          : `Up to ${formatBDT(filters.maxPrice)}`;
    chips.push({
      key: "price",
      label: `Price: ${rangeLabel}`,
      onRemove: () => onUpdate({ minPrice: "", maxPrice: "" }),
    });
  }

  if (filters.inStock === "true") {
    chips.push({
      key: "inStock",
      label: "In stock only",
      onRemove: () => onUpdate({ inStock: "" }),
    });
  } else if (filters.inStock === "false") {
    chips.push({
      key: "inStock",
      label: "Out of stock",
      onRemove: () => onUpdate({ inStock: "" }),
    });
  }

  if (filters.featured === "true") {
    chips.push({
      key: "featured",
      label: "Featured only",
      onRemove: () => onUpdate({ featured: "" }),
    });
  }

  if (filters.discounted === "true") {
    chips.push({
      key: "discounted",
      label: "Special offers",
      onRemove: () => onUpdate({ discounted: "" }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary"
        >
          <span>{chip.label}</span>
          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Remove ${chip.label}`}
            className="inline-flex size-4 items-center justify-center rounded-full transition-colors hover:bg-primary/20"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="ml-1 text-xs font-semibold text-accent-text hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
