"use client";

import { motion } from "motion/react";
import { BadgePercent, Leaf, ShieldCheck, Truck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/cn";

const PILLARS = [
  {
    id: "fresh",
    title: "Fresh Quality",
    description:
      "Every item comes directly from verified neighbourhood partner stores that replenish produce, dairy, and pantry shelves daily.",
    icon: Leaf,
    span: "lg:col-span-7",
    tone: "bg-primary text-primary-foreground",
    iconWrap: "bg-white/15 text-primary-foreground",
    descColor: "text-primary-foreground/85",
  },
  {
    id: "affordable",
    title: "Affordable Prices",
    description:
      "Honest local market pricing with clear store discounts and eligible promo codes — no hidden markups.",
    icon: BadgePercent,
    span: "lg:col-span-5",
    tone: "bg-surface text-foreground border border-border",
    iconWrap: "bg-accent-soft text-accent-text",
    descColor: "text-muted",
  },
  {
    id: "fast",
    title: "Fast Delivery",
    description:
      "Single-store fulfilment keeps your basket fresh and dispatch rapid, with live status updates from packing to arrival.",
    icon: Truck,
    span: "lg:col-span-5",
    tone: "bg-surface text-foreground border border-border",
    iconWrap: "bg-primary-soft text-primary",
    descColor: "text-muted",
  },
  {
    id: "secure",
    title: "Secure Payment",
    description:
      "Choose Cash on Delivery or pay online with Stripe Checkout, backed by server-verified payment confirmation and clear receipts.",
    icon: ShieldCheck,
    span: "lg:col-span-7",
    tone: "bg-elevated text-foreground border border-border",
    iconWrap: "bg-accent text-accent-foreground",
    descColor: "text-muted",
  },
];

export default function WhyChoose() {
  return (
    <section className="section-y">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Our Promise"
          title="Why Choose MeraMart"
          description="Built around neighbourhood trust, transparent pricing, and a smoother everyday grocery experience."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.42,
                  delay: index * 0.07,
                  ease: EASE_OUT,
                }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-soft transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-lift sm:p-8",
                  pillar.span,
                  pillar.tone
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl",
                      pillar.iconWrap
                    )}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold opacity-55 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-8 space-y-2">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className={cn("text-sm leading-relaxed sm:text-base", pillar.descColor)}>
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
