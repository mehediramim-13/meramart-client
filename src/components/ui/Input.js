"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

export default function Input({
  label,
  error,
  hint,
  icon: Icon,
  rightSlot,
  id,
  className,
  inputClassName,
  required,
  ...props
}) {
  const autoId = useId();
  const inputId = id || autoId;

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label
          htmlFor={inputId}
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
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 size-4 text-muted"
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "min-h-11 w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-foreground shadow-soft transition-[border-color,box-shadow,background-color] duration-150",
            "border-border hover:border-border-strong focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:bg-elevated disabled:opacity-70",
            Icon && "pl-10",
            rightSlot && "pr-11",
            error && "border-danger focus:border-danger focus:ring-danger/20",
            inputClassName
          )}
          {...props}
        />
        {rightSlot && (
          <div className="absolute right-2 flex items-center">{rightSlot}</div>
        )}
      </div>
      {error ? (
        <p
          id={`${inputId}-error`}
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
