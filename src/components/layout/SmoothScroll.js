"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useMotionSafe } from "@/hooks/useMotionSafe";

export default function SmoothScroll() {
  const motionSafe = useMotionSafe();

  useEffect(() => {
    if (!motionSafe) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
      prevent: (node) =>
        Boolean(node?.closest?.("[data-lenis-prevent]")),
    });

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [motionSafe]);

  return null;
}
