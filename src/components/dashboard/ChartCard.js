"use client";

import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export function ChartTooltip({ active, payload, label, formatValue }) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs shadow-lift">
      {label && (
        <p className="mb-1.5 font-semibold text-foreground">{label}</p>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div
            key={`${entry.dataKey}-${idx}`}
            className="flex items-center justify-between gap-4"
          >
            <span className="inline-flex items-center gap-1.5 text-muted">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: entry.color || "var(--chart-1)" }}
              />
              {entry.name}
            </span>
            <span className="font-bold text-foreground tabular-nums">
              {formatValue ? formatValue(entry.value, entry) : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ChartCard({
  title,
  description,
  action,
  children,
  className,
}) {
  return (
    <Card className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            {title}
          </h3>
          {description && (
            <p className="text-xs text-muted">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="w-full">{children}</div>
    </Card>
  );
}
