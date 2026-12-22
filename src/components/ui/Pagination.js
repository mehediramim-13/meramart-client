"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

function buildPages(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < totalPages - 1) pages.push("...");
  pages.push(totalPages);
  return pages;
}

export default function Pagination({
  page = 1,
  totalPages = 1,
  onPageChange,
  className,
}) {
  if (totalPages <= 1) return null;
  const pages = buildPages(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-1.5", className)}
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        aria-label="Previous page"
        className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary hover:bg-elevated disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>

      {pages.map((entry, idx) =>
        entry === "..." ? (
          <span
            key={`dots-${idx}`}
            className="inline-flex size-11 items-center justify-center text-sm text-muted"
          >
            &hellip;
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            onClick={() => onPageChange?.(entry)}
            aria-current={entry === page ? "page" : undefined}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-xl border text-sm font-semibold tabular-nums transition-all",
              entry === page
                ? "border-primary bg-primary text-primary-foreground shadow-soft"
                : "border-border bg-surface text-foreground hover:border-primary/50 hover:bg-elevated"
            )}
          >
            {entry}
          </button>
        )
      )}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
        aria-label="Next page"
        className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-primary hover:bg-elevated disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
