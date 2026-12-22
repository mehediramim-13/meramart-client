"use client";

import dynamic from "next/dynamic";
import { useMotionSafe } from "@/hooks/useMotionSafe";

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
    <LottieSvg
      src={animationData}
      autoplay
      loop={loop}
      className={className}
      aria-hidden="true"
    />
  );
}
