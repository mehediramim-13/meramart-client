"use client";

import { Compass, Home, ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import LottieAnimation from "@/components/ui/LottieAnimation";
import { emptyBasketLottie } from "@/lib/lottieAnimations";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-16 text-center">
      <div className="mb-8">
        <Logo size="md" />
      </div>

      <div className="relative mb-4 flex size-36 items-center justify-center">
        <LottieAnimation
          animationData={emptyBasketLottie}
          loop
          className="pointer-events-none absolute inset-0 size-36"
        />
        <span className="relative z-10 flex size-16 items-center justify-center rounded-3xl border border-border bg-surface text-primary shadow-lift">
          <Compass className="size-8" aria-hidden="true" />
        </span>
      </div>

      <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-accent-text">
        Error 404
      </p>
      <h1 className="mt-2 text-display-lg text-foreground">
        We couldn&apos;t find that aisle
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        The page you&apos;re looking for may have moved, expired, or never
        existed. Let&apos;s get you back to fresh groceries.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" variant="primary" size="lg">
          <Home className="size-4" aria-hidden="true" />
          Back to Home
        </Button>
        <Button href="/shop" variant="outline" size="lg">
          <ShoppingBag className="size-4" aria-hidden="true" />
          Browse Shop
        </Button>
      </div>
    </main>
  );
}
