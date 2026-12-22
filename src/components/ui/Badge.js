import { cn } from "@/lib/cn";

const TONES = {
  neutral: "bg-elevated text-foreground border-border",
  primary: "bg-primary-soft text-primary border-primary/20",
  accent: "bg-accent text-accent-foreground border-transparent",
  "accent-soft": "bg-accent-soft text-accent-text border-accent/25",
  success: "bg-primary-soft text-success border-success/25",
  warning:
    "bg-accent-soft text-warning border-warning/30 dark:bg-warning/15 dark:text-warning",
  danger:
    "bg-danger/10 text-danger border-danger/25 dark:bg-danger/15 dark:text-danger",
  info: "bg-info/10 text-info border-info/25 dark:bg-info/15 dark:text-info",
};

export default function Badge({
  children,
  tone = "neutral",
  dot = false,
  className,
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 tracking-tight",
        TONES[tone] || TONES.neutral,
        className
      )}
    >
      {dot && (
        <span
          className="size-1.5 shrink-0 rounded-full bg-current"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
