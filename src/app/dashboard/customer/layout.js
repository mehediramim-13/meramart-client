"use client";

import RequireAuth from "@/components/auth/RequireAuth";
import { ROLES } from "@/lib/constants";

export default function CustomerLayout({ children }) {
  return <RequireAuth allowedRoles={[ROLES.CUSTOMER]}>{children}</RequireAuth>;
}
