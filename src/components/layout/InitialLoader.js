"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Logo from "@/components/ui/Logo";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { useMounted } from "@/hooks/useMounted";

const STORAGE_KEY = "meramart_splash_seen";

export default function InitialLoader() {
  const mounted = useMounted();
  const motionSafe = useMotionSafe();
  const [dismissed, setDismissed] = useState(false);

  const shouldShow =
    mounted &&
    motionSafe &&
    !dismissed &&
    (() => {
      try {
        return !sessionStorage.getItem(STORAGE_KEY);
      } catch {
        return false;
      }
    })();

  useEffect(() => {
    if (!shouldShow) return;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setDismissed(true);
    }, 820);
    return () => clearTimeout(timer);
  }, [shouldShow]);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="meramart-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-background"
          role="status"
          aria-label="Loading MeraMart"
        >
          <Logo size="lg" animated />
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="h-1 w-32 origin-left rounded-full bg-gradient-to-r from-primary to-accent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
