"use client";

import { useEffect } from "react";
import { AlertTriangle, Home, LayoutDashboard, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("MeraMart route error:", error);
  }, [error]);

  return (
    <main className="container-page flex min-h-[70dvh] items-center justify-center py-16">
      <Card className="mx-auto max-w-lg space-y-6 p-8 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-danger/10 text-danger">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </span>

        <div className="space-y-2">
          <h1 className="text-display-md text-foreground">
            Something unexpected happened
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            {error?.message ||
              "We ran into an issue loading this view. Try refreshing or return safely to Home or your Dashboard."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" onClick={() => reset?.()}>
            <RefreshCw className="size-4" aria-hidden="true" />
            Try Again
          </Button>
          <Button variant="outline" href="/">
            <Home className="size-4" aria-hidden="true" />
            Home
          </Button>
          <Button variant="ghost" href="/dashboard">
            <LayoutDashboard className="size-4" aria-hidden="true" />
            Dashboard
          </Button>
        </div>
      </Card>
    </main>
  );
}
