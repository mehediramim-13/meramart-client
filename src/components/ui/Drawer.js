"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";

const POSITION_STYLES = {
  left: {
    container: "justify-start items-stretch",
    panel: "h-full w-full max-w-xs sm:max-w-sm rounded-r-2xl border-r",
    initial: { x: "-100%" },
    animate: { x: 0 },
    exit: { x: "-100%" },
  },
  right: {
    container: "justify-end items-stretch",
    panel: "h-full w-full max-w-xs sm:max-w-sm rounded-l-2xl border-l",
    initial: { x: "100%" },
    animate: { x: 0 },
    exit: { x: "100%" },
  },
  bottom: {
    container: "justify-center items-end",
    panel: "max-h-[85dvh] w-full rounded-t-3xl border-t",
    initial: { y: "100%" },
    animate: { y: 0 },
    exit: { y: "100%" },
  },
};

export default function Drawer({
  open,
  onClose,
  side = "right",
  title,
  children,
  footer,
  className,
}) {
  const cfg = POSITION_STYLES[side] || POSITION_STYLES.right;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn("fixed inset-0 z-50 flex", cfg.container)}
          role="dialog"
          aria-modal="true"
          aria-label={title || "Panel"}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-overlay backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={cfg.initial}
            animate={cfg.animate}
            exit={cfg.exit}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className={cn(
              "relative z-10 flex flex-col border-border bg-surface shadow-lift",
              cfg.panel,
              className
            )}
          >
            {side === "bottom" && (
              <div className="flex justify-center pt-3">
                <span className="h-1.5 w-11 rounded-full bg-border-strong" />
              </div>
            )}
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="inline-flex size-10 items-center justify-center rounded-xl text-muted transition-colors hover:bg-elevated hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
            {footer && (
              <div className="border-t border-border bg-elevated/50 px-5 py-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
