import { Ban, Check } from "lucide-react";
import { ORDER_STATUS, ORDER_TIMELINE_STEPS } from "@/lib/constants";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/cn";

export default function OrderTimeline({ status, timeline = [] }) {
  if (status === ORDER_STATUS.CANCELLED) {
    const cancelEntry = [...timeline]
      .reverse()
      .find((t) => t.status === ORDER_STATUS.CANCELLED);

    return (
      <div className="flex items-start gap-3 rounded-2xl border border-danger/35 bg-danger/10 p-4 text-sm text-danger">
        <Ban className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div className="space-y-0.5">
          <p className="font-semibold">Order Cancelled</p>
          {cancelEntry?.note && (
            <p className="text-xs opacity-90">{cancelEntry.note}</p>
          )}
          {cancelEntry?.timestamp && (
            <p className="text-xs opacity-75">
              {formatDateTime(cancelEntry.timestamp)}
            </p>
          )}
        </div>
      </div>
    );
  }

  const currentIdx = ORDER_TIMELINE_STEPS.indexOf(status);
  const timeByStatus = new Map(
    timeline.map((entry) => [entry.status, entry.timestamp])
  );

  return (
    <ol
      aria-label="Order tracking timeline"
      className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6"
    >
      {ORDER_TIMELINE_STEPS.map((step, idx) => {
        const completed = currentIdx >= 0 && idx < currentIdx;
        const active = idx === currentIdx;
        const ts = timeByStatus.get(step);

        return (
          <li
            key={step}
            className={cn(
              "relative flex flex-col gap-1.5 rounded-xl border p-3 text-xs transition-colors",
              completed
                ? "border-primary/35 bg-primary-soft/55 text-foreground"
                : active
                  ? "border-accent bg-accent-soft/75 text-foreground shadow-soft"
                  : "border-border bg-elevated/40 text-muted"
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums",
                  completed
                    ? "bg-primary text-primary-foreground"
                    : active
                      ? "bg-accent text-accent-foreground"
                      : "bg-border text-muted"
                )}
              >
                {completed ? <Check className="size-3.5" strokeWidth={2.5} /> : idx + 1}
              </span>
              <span className="font-semibold leading-tight">{step}</span>
            </div>
            {ts && (
              <span className="pl-8 text-[11px] text-muted">
                {formatDateTime(ts)}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
