"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useMotionSafe } from "@/hooks/useMotionSafe";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP);

const SLIDES = [
  {
    id: "fresh-harvest",
    eyebrow: "Local Morning Harvest",
    heading: "Farm-fresh groceries from stores you already trust.",
    text: "Explore crisp vegetables, seasonal fruits, dairy, and pantry staples handpicked by verified neighbourhood stores and delivered right to your kitchen.",
    ctaHref: "/shop",
    ctaLabel: "Shop Now",
    secondaryHref: "/shop?discounted=true",
    secondaryLabel: "Explore Offers",
    badge: "Freshness First",
    palette: "from-primary-soft/85 via-background to-accent-soft/65 dark:from-primary-soft/40 dark:via-background dark:to-accent-soft/30",
    artVariant: "harvest",
  },
  {
    id: "weekly-savings",
    eyebrow: "Honest Market Prices",
    heading: "Everyday essentials with transparent store deals.",
    text: "Compare real discounts across local grocers, stack eligible promo codes at checkout, and enjoy free doorstep delivery on qualifying orders.",
    ctaHref: "/shop?discounted=true",
    ctaLabel: "Shop Now",
    secondaryHref: "/shop",
    secondaryLabel: "Browse Catalogue",
    badge: "Daily Store Deals",
    palette: "from-accent-soft/75 via-background to-primary-soft/70 dark:from-accent-soft/30 dark:via-background dark:to-primary-soft/35",
    artVariant: "deals",
  },
  {
    id: "smart-delivery",
    eyebrow: "Smart Grocery Delivery",
    heading: "From basket to doorstep, tracked at every step.",
    text: "Order from your favourite neighbourhood store, pay with Cash on Delivery or Stripe Checkout, and follow live order updates in real time.",
    ctaHref: "/shop?inStock=true",
    ctaLabel: "Shop Now",
    secondaryHref: "/register",
    secondaryLabel: "Join MeraMart",
    badge: "Live Order Tracking",
    palette: "from-primary-soft/75 via-elevated/60 to-accent-soft/60 dark:from-elevated dark:via-background dark:to-primary-soft/30",
    artVariant: "delivery",
  },
];

function HeroArtwork({ variant }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[380px] sm:max-w-[430px]"
    >
      <div className="hero-float-slow absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/18 via-accent/14 to-primary/8 blur-2xl" />

      <div className="relative flex size-full items-center justify-center rounded-[2.25rem] border border-border bg-surface/85 p-6 shadow-lift backdrop-blur-md">
        <svg
          viewBox="0 0 360 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-full"
        >
          <circle
            cx="180"
            cy="180"
            r="142"
            className="fill-elevated stroke-border"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle
            cx="180"
            cy="180"
            r="102"
            className="fill-primary-soft/70 dark:fill-primary-soft/45"
          />

          {variant === "harvest" && (
            <g className="hero-float">
              <path
                d="M110 198h140l-16 74a16 16 0 0 1-15.6 12.6h-76.8A16 16 0 0 1 126 272l-16-74Z"
                className="fill-primary"
              />
              <rect
                x="98"
                y="180"
                width="164"
                height="22"
                rx="11"
                className="fill-primary-hover"
              />
              <path
                d="M138 180c0-42 84-42 84 0"
                className="stroke-accent"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx="152" cy="162" r="24" className="fill-accent" />
              <circle cx="204" cy="156" r="28" className="fill-[#2f855a] dark:fill-[#6ccf8e]" />
              <path
                d="M180 120c2-22 18-36 38-34-2 22-16 36-38 34Z"
                className="fill-accent"
              />
              <path
                d="M148 228l32 24 32-24"
                className="stroke-primary-foreground/85"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {variant === "deals" && (
            <g className="hero-float">
              <rect
                x="104"
                y="112"
                width="152"
                height="156"
                rx="28"
                className="fill-primary"
              />
              <path
                d="M146 112v-14a34 34 0 0 1 68 0v14"
                className="stroke-accent"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx="180" cy="190" r="44" className="fill-accent" />
              <path
                d="M164 206l32-32"
                className="stroke-accent-foreground"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx="164" cy="174" r="6" className="fill-accent-foreground" />
              <circle cx="196" cy="206" r="6" className="fill-accent-foreground" />
            </g>
          )}

          {variant === "delivery" && (
            <g className="hero-float">
              <rect
                x="92"
                y="136"
                width="126"
                height="96"
                rx="18"
                className="fill-primary"
              />
              <path
                d="M218 164h38l24 30v38h-62v-68Z"
                className="fill-accent"
              />
              <rect
                x="230"
                y="176"
                width="26"
                height="20"
                rx="5"
                className="fill-surface"
              />
              <circle cx="132" cy="238" r="20" className="fill-foreground stroke-surface" strokeWidth="6" />
              <circle cx="244" cy="238" r="20" className="fill-foreground stroke-surface" strokeWidth="6" />
              <path
                d="M126 178l24 20 38-36"
                className="stroke-primary-foreground"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>

        <div className="hero-pill-1 absolute -left-3 top-8 flex items-center gap-2 rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-lift sm:-left-6">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Leaf className="size-4" />
          </span>
          <div className="text-left">
            <p className="text-xs font-bold text-foreground">Verified Fresh</p>
            <p className="text-[11px] text-muted">Daily store restocks</p>
          </div>
        </div>

        <div className="hero-pill-2 absolute -bottom-3 -right-2 flex items-center gap-2 rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-lift sm:-right-5">
          <span className="flex size-8 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
            {variant === "delivery" ? (
              <Truck className="size-4" />
            ) : (
              <Store className="size-4" />
            )}
          </span>
          <div className="text-left">
            <p className="text-xs font-bold text-foreground">Local Stores</p>
            <p className="text-[11px] text-muted">COD &amp; Stripe Ready</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const motionSafe = useMotionSafe();
  const containerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const emblaPlugins = useMemo(
    () =>
      motionSafe
        ? [
            Autoplay({
              delay: 5600,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]
        : [],
    [motionSafe]
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", duration: motionSafe ? 28 : 0 },
    emblaPlugins
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useGSAP(
    () => {
      if (!motionSafe) return;
      gsap.to(".hero-float", {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-pill-1", {
        y: -7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-pill-2", {
        y: 7,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef, dependencies: [motionSafe] }
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((idx) => emblaApi?.scrollTo(idx), [emblaApi]);

  return (
    <section
      ref={containerRef}
      aria-label="Featured highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-border"
    >
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply dark:opacity-15 dark:mix-blend-screen"
      />

      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={cn(
                "min-w-0 flex-[0_0_100%] bg-gradient-to-br",
                slide.palette
              )}
            >
              <div className="container-page py-12 sm:py-16 lg:py-20">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="space-y-6 lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary shadow-soft backdrop-blur-xs">
                      <Sparkles
                        className="size-3.5 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{slide.eyebrow}</span>
                    </div>

                    {idx === 0 ? (
                      <h1 className="text-display-xl text-foreground">
                        {slide.heading}
                      </h1>
                    ) : (
                      <h2 className="text-display-xl text-foreground">
                        {slide.heading}
                      </h2>
                    )}

                    <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                      {slide.text}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button variant="primary" size="lg" href={slide.ctaHref}>
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight
                          className="arrow-nudge size-4"
                          aria-hidden="true"
                        />
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        href={slide.secondaryHref}
                      >
                        {slide.secondaryLabel}
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <HeroArtwork variant={slide.artVariant} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-page pb-6 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {SLIDES.map((slide, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => scrollTo(idx)}
                  className="group flex h-11 items-center py-4"
                >
                  <span
                    className={cn(
                      "relative block h-1.5 overflow-hidden rounded-full transition-all duration-300",
                      active
                        ? "w-14 bg-border-strong"
                        : "w-6 bg-border-strong/70 group-hover:bg-primary/50"
                    )}
                  >
                    {active && (
                      <span
                        key={`${selectedIndex}-${paused ? "p" : "r"}`}
                        className="absolute inset-y-0 left-0 rounded-full bg-accent"
                        style={{
                          width: "100%",
                          transformOrigin: "left",
                          animation:
                            motionSafe && !paused
                              ? "heroProgress 5.6s linear forwards"
                              : "none",
                        }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs font-semibold tabular-nums text-muted">
              0{selectedIndex + 1} / 0{SLIDES.length}
            </span>
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-soft transition-colors hover:border-primary hover:bg-elevated"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next slide"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-soft transition-colors hover:border-primary hover:bg-elevated"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes heroProgress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
}
