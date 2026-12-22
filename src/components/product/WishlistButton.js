"use client";

import { useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/cn";

export default function WishlistButton({ product, className }) {
  const { isWishlisted, toggleWishlist, canWishlist } = useWishlist();
  const [busy, setBusy] = useState(false);

  if (!canWishlist) return null;
  const saved = isWishlisted(product);

  async function handleToggle(e) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      await toggleWishlist(product);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={busy}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={saved}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border shadow-soft backdrop-blur-md transition-[transform,background-color,border-color,color] duration-200 active:scale-90",
        saved
          ? "border-accent/40 bg-accent text-accent-foreground"
          : "border-border/80 bg-surface/90 text-foreground hover:border-accent/60 hover:text-accent-text",
        className
      )}
    >
      {busy ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Heart className={cn("size-4", saved && "fill-current")} />
      )}
    </button>
  );
}
