import Link from "next/link";
import { Leaf, ShieldCheck, Store, Truck } from "lucide-react";
import Logo from "@/components/ui/Logo";

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "Handpicked local produce",
    text: "Sourced directly from neighbourhood partner stores every morning.",
  },
  {
    icon: Truck,
    title: "Fast doorstep delivery",
    text: "Live order tracking from confirmation right to your kitchen door.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible, secure checkout",
    text: "Pay on delivery or with Stripe Checkout — always transparent pricing.",
  },
];

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="container-page py-8 sm:py-12 lg:py-14">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-lift lg:grid-cols-12">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-footer p-10 text-footer-foreground lg:col-span-5 lg:flex">
          <div
            aria-hidden="true"
            className="bg-grain pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[#6ccf8e]/20 blur-3xl"
          />

          <div className="relative z-10 space-y-6">
            <Link href="/" className="inline-flex">
              <Logo variant="light" size="md" />
            </Link>
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#fdba74]">
                <Store className="size-3.5" aria-hidden="true" />
                Local Market, Delivered
              </span>
              <h2 className="font-display text-3xl font-bold leading-tight text-footer-foreground">
                Fresh groceries from your neighbourhood stores.
              </h2>
              <p className="text-sm leading-relaxed text-footer-muted">
                Browse daily essentials, apply store offers, track every step of
                delivery, or manage your own MeraMart storefront.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 space-y-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/6 p-3.5 backdrop-blur-xs"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-[#fdba74]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-footer-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs leading-relaxed text-footer-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        <section className="p-6 sm:p-10 lg:col-span-7">
          <div className="mx-auto max-w-md">
            <div className="mb-7 space-y-2">
              <h1 className="text-display-md text-foreground">{title}</h1>
              <p className="text-sm text-muted">{subtitle}</p>
            </div>
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}
