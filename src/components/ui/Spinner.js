import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export default function Spinner({ size = "md", label = "Loading", className }) {
  const sizes = {
    sm: "size-4",
    md: "size-6",
    lg: "size-9",
  };
  return (
    <span role="status" className={cn("inline-flex items-center gap-2", className)}>
      <Loader2
        className={cn("animate-spin text-primary", sizes[size] || sizes.md)}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
