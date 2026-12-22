"use client";

import RequireAuth from "@/components/auth/RequireAuth";
import { ROLES } from "@/lib/constants";

export default function ManagerLayout({ children }) {
  return <RequireAuth allowedRoles={[ROLES.MANAGER]}>{children}</RequireAuth>;
}
