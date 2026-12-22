"use client";

import { useState } from "react";
import { RotateCcw, Store, Tag } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function FilterPanel({
  filters,
  categories = [],
  stores = [],
  onUpdate,
  onClear,
  activeCount = 0,
}) {
  const [minDraft, setMinDraft] = useState(filters.minPrice);
  const [maxDraft, setMaxDraft] = useState(filters.maxPrice);

  function applyPrice(e) {
    e.preventDefault();
    const minNum = minDraft !== "" ? Number(minDraft) : undefined;
    const maxNum = maxDraft !== "" ? Number(maxDraft) : undefined;
    if (minNum !== undefined && maxNum !== undefined && minNum > maxNum) {
      onUpdate({ minPrice: maxDraft, maxPrice: minDraft });
      setMinDraft(maxDraft);
      setMaxDraft(minDraft);
      return;
    }
    onUpdate({ minPrice: minDraft, maxPrice: maxDraft });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Filters
        </h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setMinDraft("");
              setMaxDraft("");
              onClear();
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset all
          </button>
        )}
      </div>

      <div className="space-y-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
          <Tag className="size-3.5" aria-hidden="true" />
          Category
        </span>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onUpdate({ category: "" })}
            className={cn(
              "flex min-h-10 items-center justify-between rounded-xl px-3 text-left text-sm font-medium transition-colors",
              !filters.category
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-elevated"
            )}
          >
            All Categories
          </button>
          {categories.map((cat) => {
            const val = cat.slug || String(cat._id);
            const active =
              filters.category === val || filters.category === String(cat._id);
            return (
              <button
                key={String(cat._id)}
                type="button"
                onClick={() => onUpdate({ category: active ? "" : val })}
                className={cn(
                  "flex min-h-10 items-center justify-between rounded-xl px-3 text-left text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-elevated"
                )}
              >
                <span className="truncate">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border pt-5">
        <Select
          label="Store"
          icon={Store}
          value={filters.store}
          onChange={(e) => onUpdate({ store: e.target.value })}
          placeholder="All Partner Stores"
          options={stores.map((s) => ({
            value: s.slug || String(s._id),
            label: s.name,
          }))}
        />
      </div>

      <form onSubmit={applyPrice} className="space-y-3 border-t border-border pt-5">
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Price Range (৳)
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          <Input
            type="number"
            min="0"
            placeholder="Min ৳"
            aria-label="Minimum price"
            value={minDraft}
            onChange={(e) => setMinDraft(e.target.value)}
          />
          <Input
            type="number"
            min="0"
            placeholder="Max ৳"
            aria-label="Maximum price"
            value={maxDraft}
            onChange={(e) => setMaxDraft(e.target.value)}
          />
        </div>
        <Button type="submit" variant="outline" size="sm" fullWidth>
          Apply Price
        </Button>
      </form>

      <div className="space-y-3 border-t border-border pt-5">
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Availability
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { value: "", label: "All" },
            { value: "true", label: "In Stock" },
            { value: "false", label: "Out" },
          ].map((opt) => {
            const active = filters.inStock === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onUpdate({ inStock: opt.value })}
                className={cn(
                  "min-h-10 rounded-xl border px-2 text-xs font-semibold transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-foreground hover:bg-elevated"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5 border-t border-border pt-5">
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-elevated/60 px-3.5 py-2.5">
          <span className="text-sm font-medium text-foreground">
            Featured only
          </span>
          <input
            type="checkbox"
            checked={filters.featured === "true"}
            onChange={(e) =>
              onUpdate({ featured: e.target.checked ? "true" : "" })
            }
            className="size-4 accent-primary"
          />
        </label>

        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-elevated/60 px-3.5 py-2.5">
          <span className="text-sm font-medium text-foreground">
            Discounted items only
          </span>
          <input
            type="checkbox"
            checked={filters.discounted === "true"}
            onChange={(e) =>
              onUpdate({ discounted: e.target.checked ? "true" : "" })
            }
            className="size-4 accent-primary"
          />
        </label>
      </div>
    </div>
  );
}
