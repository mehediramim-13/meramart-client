"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { getRoleDashboardPath } from "@/lib/constants";
import Skeleton from "@/components/ui/Skeleton";

export default function DashboardIndexPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (isPending || !session?.user) return;
    router.replace(getRoleDashboardPath(session.user.role));
  }, [isPending, session, router]);

  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-64" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-32 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
