"use client";

import Logo from "@/components/ui/Logo";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 px-6 py-16"
    >
      <Logo size="md" animated />
      <p className="text-xs font-medium tracking-wide text-muted">
        Loading fresh groceries...
      </p>
    </div>
  );
}
