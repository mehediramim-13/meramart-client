"use client";

import dynamic from "next/dynamic";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { cn } from "@/lib/cn";

const LottieSvg = dynamic(
  () => import("lottie-react").then((mod) => mod.LottieSvg),
  { ssr: false }
);

export default function LottieAnimation({
  animationData,
  loop = true,
  className,
}) {
  const motionSafe = useMotionSafe();
  if (!motionSafe || !animationData) return null;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none overflow-hidden", className)}
    >
      <LottieSvg
        src={animationData}
        autoplay
        loop={loop}
        className="size-full"
      />
    </div>
  );
}
