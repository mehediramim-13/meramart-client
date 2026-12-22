"use client";

import dynamic from "next/dynamic";
import { ShoppingBasket } from "lucide-react";
import Button from "./Button";
import { emptyBasketLottie } from "@/lib/lottieAnimations";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { cn } from "@/lib/cn";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function EmptyState({
  icon: Icon = ShoppingBasket,
  title = "Nothing here yet",
  description = "Check back soon or try a different filter.",
  actionLabel,
  actionHref,
  onAction,
  className,
}) {
  const motionSafe = useMotionSafe();

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface/60 px-6 py-14 text-center",
        className
      )}
    >
      <div className="relative mb-4 flex size-28 items-center justify-center">
        {motionSafe && (
          <Lottie
            animationData={emptyBasketLottie}
            loop
            className="pointer-events-none absolute inset-0 size-28"
            aria-hidden="true"
          />
        )}
        <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-border bg-surface text-primary shadow-soft">
          <Icon className="size-7" aria-hidden="true" />
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>

      {(actionLabel && (actionHref || onAction)) && (
        <div className="mt-6">
          <Button href={actionHref} onClick={onAction} variant="primary">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
