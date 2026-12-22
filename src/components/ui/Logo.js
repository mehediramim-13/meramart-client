"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

const SIZES = {
  sm: { box: "size-8", text: "text-xl", gap: "gap-2" },
  md: { box: "size-9", text: "text-2xl", gap: "gap-2.5" },
  lg: { box: "size-12", text: "text-3xl", gap: "gap-3" },
};

export function LogoMark({
  variant = "default",
  animated = false,
  className,
}) {
  const isLight = variant === "light";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        width="48"
        height="48"
        rx="13"
        className={isLight ? "fill-footer-foreground" : "fill-primary"}
      />
      {animated ? (
        <motion.path
          d="M13 35V16l11 12.5L35 16v19"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isLight ? "stroke-footer" : "stroke-primary-foreground"}
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : (
        <path
          d="M13 35V16l11 12.5L35 16v19"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isLight ? "stroke-footer" : "stroke-primary-foreground"}
        />
      )}
      {animated ? (
        <motion.path
          d="M32 15.5C31.5 9 35.5 5 42.5 5 43 11.5 39 15.6 32 15.5Z"
          className="fill-accent"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.38, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "33px 15px" }}
        />
      ) : (
        <path
          d="M32 15.5C31.5 9 35.5 5 42.5 5 43 11.5 39 15.6 32 15.5Z"
          className="fill-accent"
        />
      )}
    </svg>
  );
}

export default function Logo({
  variant = "default",
  size = "md",
  iconOnly = false,
  animated = false,
  className,
}) {
  const s = SIZES[size] || SIZES.md;
  const isLight = variant === "light";

  return (
    <span
      className={cn("inline-flex select-none items-center", s.gap, className)}
      aria-label="MeraMart"
    >
      <LogoMark variant={variant} animated={animated} className={s.box} />
      {!iconOnly && (
        <span
          className={cn(
            "font-display font-bold leading-none tracking-tight",
            s.text
          )}
        >
          <span className={isLight ? "text-footer-foreground" : "text-primary"}>
            Mera
          </span>
          <span className={isLight ? "text-[#fdba74]" : "text-accent-text"}>
            Mart
          </span>
        </span>
      )}
    </span>
  );
}
