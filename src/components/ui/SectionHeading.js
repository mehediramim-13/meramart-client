import { cn } from "@/lib/cn";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  size = "lg",
  action,
  className,
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered
          ? "mx-auto max-w-2xl items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className={cn("space-y-2.5", centered && "flex flex-col items-center")}>
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "text-foreground",
            size === "lg" && "text-display-lg",
            size === "md" && "text-display-md",
            size === "sm" && "text-display-sm"
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
