"use client";

import { useReducedMotion } from "motion/react";

export function useMotionSafe() {
  const prefersReduced = useReducedMotion();
  return !prefersReduced;
}
