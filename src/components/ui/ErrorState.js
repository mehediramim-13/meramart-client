"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "./Button";
import { cn } from "@/lib/cn";

export default function ErrorState({
  title = "Something went wrong",
  message = "We could not load this information right now. Please try again.",
  onRetry,
  actionLabel,
  actionHref,
  className,
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-danger/30 bg-surface px-6 py-12 text-center shadow-soft",
        className
      )}
    >
      <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-danger/10 text-danger">
        <AlertTriangle className="size-7" aria-hidden="true" />
      </span>
      <h3 className="font-display text-xl font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
        {message}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <Button variant="primary" onClick={onRetry}>
            <RefreshCw className="size-4" aria-hidden="true" />
            Try Again
          </Button>
        )}
        {actionLabel && actionHref && (
          <Button variant="outline" href={actionHref}>
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
