"use client";

import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/cn";

const RULES = [
  { id: "len", label: "At least 6 characters", test: (v) => v.length >= 6 },
  { id: "upper", label: "One uppercase letter (A–Z)", test: (v) => /[A-Z]/.test(v) },
  { id: "lower", label: "One lowercase letter (a–z)", test: (v) => /[a-z]/.test(v) },
];

export default function PasswordChecklist({ password = "" }) {
  return (
    <ul
      aria-label="Password requirements"
      className="grid gap-1.5 rounded-xl border border-border bg-elevated/60 p-3 text-xs sm:grid-cols-3"
    >
      {RULES.map((rule) => {
        const passed = rule.test(password);
        return (
          <li
            key={rule.id}
            className={cn(
              "flex items-center gap-1.5 font-medium transition-colors",
              passed ? "text-success" : "text-muted"
            )}
          >
            {passed ? (
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
            ) : (
              <Circle className="size-3.5 shrink-0 opacity-60" />
            )}
            <span>{rule.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
