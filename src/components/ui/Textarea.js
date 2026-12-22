"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

export default function Textarea({
  label,
  error,
  hint,
  id,
  rows = 4,
  required,
  className,
  textareaClassName,
  ...props
}) {
  const autoId = useId();
  const fieldId = id || autoId;

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-foreground"
        >
          {label}
          {required && (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(
          "w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-foreground shadow-soft transition-[border-color,box-shadow] duration-150",
          "border-border hover:border-border-strong focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          "disabled:cursor-not-allowed disabled:bg-elevated disabled:opacity-70",
          error && "border-danger focus:border-danger focus:ring-danger/20",
          textareaClassName
        )}
        {...props}
      />
      {error ? (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className="text-xs font-medium text-danger"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
