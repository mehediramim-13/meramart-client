"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { useMounted } from "@/hooks/useMounted";
import { getRoleDashboardPath, ROLE_LABELS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";

export function sanitizeRedirect(raw) {
  if (!raw || typeof raw !== "string") return null;
  if (!raw.startsWith("/") || raw.startsWith("//")) return null;
  if (raw.startsWith("/login") || raw.startsWith("/register")) return null;
  return raw;
}

export default function RequireAuth({
  allowedRoles,
  children,
  fallback,
}) {
  const mounted = useMounted();
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const user = session?.user;
  const search = searchParams?.toString();
  const fullPath = search ? `${pathname}?${search}` : pathname || "/";

  useEffect(() => {
    // Never redirect while Better Auth session is still resolving (prevents reload logout flash)
    if (!mounted || isPending) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(fullPath)}`);
    }
  }, [mounted, isPending, user, router, fullPath]);

  if (!mounted || isPending || !user) {
    if (fallback) return fallback;
    return (
      <div className="container-page py-12">
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (
    Array.isArray(allowedRoles) &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    const ownDashboard = getRoleDashboardPath(user.role);
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-soft">
          <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
            <ShieldAlert className="size-7" aria-hidden="true" />
          </span>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Area restricted
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            You are signed in as{" "}
            <strong className="text-foreground">
              {ROLE_LABELS[user.role] || user.role}
            </strong>
            , which does not have access to this page.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href={ownDashboard} variant="primary">
              Go to My Dashboard
            </Button>
            <Button href="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
