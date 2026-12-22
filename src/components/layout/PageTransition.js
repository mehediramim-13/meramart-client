"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

export default function PageTransition({ children, className }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
