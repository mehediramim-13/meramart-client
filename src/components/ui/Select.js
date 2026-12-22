"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export default function Select({
  label,
  error,
  hint,
  icon: Icon,
  options = [],
  placeholder,
  id,
  required,
  className,
  selectClassName,
  children,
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
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 size-4 text-muted"
            aria-hidden="true"
          />
        )}
        <select
          id={fieldId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          style={{
            appearance: "none",
            WebkitAppearance: "none",
            MozAppearance: "none",
            backgroundImage: "none",
          }}
          className={cn(
            "min-h-11 w-full appearance-none rounded-xl border bg-surface py-2.5 pl-3.5 pr-10 text-sm text-foreground shadow-soft transition-[border-color,box-shadow] duration-150",
            "border-border hover:border-border-strong focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:bg-elevated disabled:opacity-70",
            Icon && "pl-10",
            error && "border-danger focus:border-danger focus:ring-danger/20",
            selectClassName
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {children
            ? children
            : options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 size-4 text-muted"
          aria-hidden="true"
        />
      </div>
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
