import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const STEPS = [
  { id: 1, label: "My Cart" },
  { id: 2, label: "Delivery & Payment" },
  { id: 3, label: "Confirmation" },
];

export default function StepIndicator({ current = 1, className }) {
  return (
    <nav aria-label="Checkout progress" className={cn("w-full", className)}>
      <ol className="flex items-center justify-center gap-2 sm:gap-4">
        {STEPS.map((step, idx) => {
          const done = step.id < current;
          const active = step.id === current;
          return (
            <li key={step.id} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-colors",
                    done
                      ? "border-primary bg-primary text-primary-foreground"
                      : active
                        ? "border-accent bg-accent text-accent-foreground shadow-soft"
                        : "border-border-strong bg-surface text-muted"
                  )}
                >
                  {done ? <Check className="size-4" strokeWidth={2.5} /> : step.id}
                </span>
                <span
                  className={cn(
                    "text-xs font-semibold sm:text-sm",
                    active
                      ? "text-foreground"
                      : done
                        ? "text-primary"
                        : "text-muted"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden h-0.5 w-8 rounded-full sm:block sm:w-14",
                    done ? "bg-primary" : "bg-border-strong"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
