"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CreditCard, PackageCheck, Search, ShoppingCart } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useMotionSafe } from "@/hooks/useMotionSafe";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    num: "01",
    title: "Browse Local Stores",
    description:
      "Search by product, filter by neighbourhood store or category, and check real-time stock and offers.",
    icon: Search,
  },
  {
    num: "02",
    title: "Fill Your Basket",
    description:
      "Add fresh groceries from your chosen store with clear unit sizes, savings, and live cart totals.",
    icon: ShoppingCart,
  },
  {
    num: "03",
    title: "Checkout Your Way",
    description:
      "Enter your delivery address, apply an eligible coupon, and choose Cash on Delivery or Stripe Checkout.",
    icon: CreditCard,
  },
  {
    num: "04",
    title: "Track to Your Door",
    description:
      "Follow every stage from store confirmation to doorstep delivery right inside your dashboard.",
    icon: PackageCheck,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const motionSafe = useMotionSafe();

  useGSAP(
    () => {
      if (!motionSafe || !lineRef.current) return;

      const path = lineRef.current;
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          end: "bottom 68%",
          scrub: 0.6,
        },
      });

      gsap.from(".how-step-card", {
        opacity: 0,
        y: 22,
        duration: 0.45,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [motionSafe] }
  );

  return (
    <section
      ref={sectionRef}
      className="section-y border-y border-border bg-elevated/55"
    >
      <div className="container-page space-y-12">
        <SectionHeading
          eyebrow="Simple Process"
          title="How It Works"
          description="Four straightforward steps from discovering neighbourhood groceries to unpacking fresh bags at home."
          align="center"
        />

        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 right-0 top-12 hidden h-10 w-full lg:block"
          >
            <path
              d="M 90 20 H 910"
              stroke="var(--border-strong)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
            />
            <path
              ref={lineRef}
              d="M 90 20 H 910"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.num}
                  className="how-step-card flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-bold text-accent-text tabular-nums">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
