"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { cn } from "@/lib/cn";

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.12A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.12Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.12c.95-2.84 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function GoogleButton({ callbackURL = "/", className }) {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const fullCallback = callbackURL.startsWith("http")
        ? callbackURL
        : `${origin}${callbackURL.startsWith("/") ? callbackURL : `/${callbackURL}`}`;

      const result = await signIn.social({
        provider: "google",
        callbackURL: fullCallback,
      });

      if (result?.error) {
        toast.error(result.error.message || "Google sign-in failed");
        setLoading(false);
      }
    } catch (err) {
      toast.error(err?.message || "Could not start Google sign-in");
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleGoogle}
      className={cn(
        "relative inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-xl border border-border-strong bg-surface px-4 text-sm font-semibold text-foreground shadow-soft transition-[transform,border-color,background-color,box-shadow] duration-200",
        "hover:-translate-y-0.5 hover:border-primary/50 hover:bg-elevated active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
        className
      )}
    >
      {loading ? (
        <Loader2 className="size-4 animate-spin text-primary" />
      ) : (
        <GoogleGlyph />
      )}
      <span>Continue with Google</span>
    </button>
  );
}
