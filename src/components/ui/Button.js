"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-primary-foreground border border-transparent hover:bg-primary-hover hover:shadow-glow-primary",
  accent:
    "bg-accent text-accent-foreground border border-transparent hover:bg-accent-hover hover:shadow-glow-accent",
  outline:
    "bg-surface text-foreground border border-border-strong hover:border-primary hover:bg-primary-soft/50 hover:text-primary",
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-elevated",
  danger:
    "bg-danger text-danger-foreground border border-transparent hover:brightness-110 hover:shadow-glow-danger",
};

const SIZE_CLASSES = {
  sm: "min-h-11 px-3.5 text-sm gap-1.5",
  md: "min-h-11 px-5 text-sm font-semibold gap-2",
  lg: "min-h-12 px-6 text-base font-semibold gap-2.5",
  icon: "size-11 p-0",
};

function AnimatedCheck() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="size-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.5L8.2 14.2L15.8 6.3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 22,
          strokeDashoffset: 0,
          "--dash": 22,
        }}
        className="animate-draw"
      />
    </svg>
  );
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  success = false,
  successLabel,
  href,
  disabled = false,
  type = "button",
  fullWidth = false,
  className,
  ...rest
}) {
  const isDisabled = disabled || loading;

  const classes = cn(
    "group relative inline-flex select-none items-center justify-center rounded-xl font-semibold tracking-[-0.005em]",
    "transition-[transform,background-color,border-color,box-shadow,color,opacity] duration-200 ease-out",
    "hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0",
    "focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2",
    "disabled:pointer-events-none disabled:opacity-55 disabled:translate-y-0 disabled:shadow-none",
    "[&_svg.arrow-nudge]:transition-transform [&_svg.arrow-nudge]:duration-200 group-hover:[&_svg.arrow-nudge]:translate-x-1",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    fullWidth && "w-full",
    className
  );

  const inner = (
    <>
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2 transition-opacity duration-150",
          (loading || success) && "opacity-0"
        )}
      >
        {children}
      </span>

      {loading && (
        <span
          className="absolute inset-0 inline-flex items-center justify-center"
          aria-hidden="true"
        >
          <Loader2 className="size-4 animate-spin" />
        </span>
      )}

      {!loading && success && (
        <span className="absolute inset-0 inline-flex items-center justify-center gap-1.5">
          <AnimatedCheck />
          {successLabel ? <span>{successLabel}</span> : null}
        </span>
      )}
    </>
  );

  if (href && !isDisabled) {
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
    >
      {inner}
    </button>
  );
}
