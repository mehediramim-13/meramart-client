"use client";

import CountUp from "react-countup";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { cn } from "@/lib/cn";

const TONE_STYLES = {
  primary: "bg-primary-soft text-primary",
  accent: "bg-accent-soft text-accent-text",
  success: "bg-primary-soft text-success",
  danger: "bg-danger/10 text-danger",
  info: "bg-info/10 text-info",
  neutral: "bg-elevated text-foreground",
};

export default function StatCard({
  label,
  value = 0,
  prefix = "",
  suffix = "",
  decimals = 0,
  helper,
  icon: Icon,
  tone = "primary",
  className,
}) {
  const motionSafe = useMotionSafe();
  const num = Number(value ?? 0);

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-5 shadow-soft transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <p className="truncate text-xs font-semibold uppercase tracking-wider text-muted">
            {label}
          </p>
          <p className="font-display text-3xl font-bold leading-none text-foreground tabular-nums">
            {motionSafe && Number.isFinite(num) && num > 2 ? (
              <CountUp
                end={num}
                duration={0.5}
                separator=","
                decimals={decimals}
                prefix={prefix}
                suffix={suffix}
                preserveValue
              />
            ) : (
              `${prefix}${num.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              })}${suffix}`
            )}
          </p>
          {helper && <p className="text-xs text-muted">{helper}</p>}
        </div>
        {Icon && (
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-xl",
              TONE_STYLES[tone] || TONE_STYLES.primary
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
      </div>
    </div>
  );
}
