"use client";

import RequireAuth from "@/components/auth/RequireAuth";
import { ROLES } from "@/lib/constants";

export default function AdminLayout({ children }) {
  return <RequireAuth allowedRoles={[ROLES.ADMIN]}>{children}</RequireAuth>;
}
