import {
  Ban,
  CheckCircle2,
  Clock,
  Package,
  PackageCheck,
  Sparkles,
  Truck,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/cn";

const STATUS_MAP = {
  Pending: {
    classes:
      "bg-accent-soft text-accent-text border-accent/30 dark:bg-warning/15 dark:text-warning",
    Icon: Clock,
  },
  Confirmed: {
    classes: "bg-info/10 text-info border-info/25 dark:bg-info/15",
    Icon: CheckCircle2,
  },
  Processing: {
    classes: "bg-info/10 text-info border-info/25 dark:bg-info/15",
    Icon: Package,
  },
  "Ready for Delivery": {
    classes: "bg-primary-soft text-primary border-primary/25",
    Icon: PackageCheck,
  },
  "Out for Delivery": {
    classes: "bg-accent-soft text-accent-text border-accent/30",
    Icon: Truck,
  },
  Delivered: {
    classes: "bg-primary-soft text-success border-success/30",
    Icon: Sparkles,
  },
  Cancelled: {
    classes:
      "bg-danger/12 text-danger border-danger/35 line-through decoration-danger/60",
    Icon: Ban,
  },
  Paid: {
    classes: "bg-primary-soft text-success border-success/30",
    Icon: CheckCircle2,
  },
  Unpaid: {
    classes:
      "bg-accent-soft text-accent-text border-accent/30 dark:bg-warning/15 dark:text-warning",
    Icon: Clock,
  },
  Active: {
    classes: "bg-primary-soft text-success border-success/30",
    Icon: CheckCircle2,
  },
  Inactive: {
    classes: "bg-danger/10 text-danger border-danger/30",
    Icon: XCircle,
  },
  "In Stock": {
    classes: "bg-primary-soft text-success border-success/30",
    Icon: CheckCircle2,
  },
  "Low Stock": {
    classes:
      "bg-accent-soft text-accent-text border-accent/30 dark:bg-warning/15 dark:text-warning",
    Icon: Clock,
  },
  "Out of Stock": {
    classes: "bg-danger/10 text-danger border-danger/30",
    Icon: Ban,
  },
};

export default function StatusBadge({ status, className }) {
  const cfg = STATUS_MAP[status] || {
    classes: "bg-elevated text-foreground border-border",
    Icon: null,
  };
  const Icon = cfg.Icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        cfg.classes,
        className
      )}
    >
      {Icon ? <Icon className="size-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{status}</span>
    </span>
  );
}
