"use client";

import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import { ArrowRight, Layers, Tag } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { getCategories } from "@/services/catalog.service";
import { queryKeys } from "@/lib/query-keys";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/cn";

export default function PopularCategories() {
  const { data: categories = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.categories,
    queryFn: getCategories,
  });

  const visible = categories.slice(0, 8);

  return (
    <section className="section-y">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Shop By Aisle"
          title="Popular Categories"
          description="Jump straight into the aisles you shop every week."
          action={
            <Button variant="outline" href="/shop">
              <span>All Categories</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Button>
          }
        />

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={i}
                className={cn(
                  "h-44 w-full rounded-2xl",
                  i === 0 && "sm:col-span-2"
                )}
              />
            ))}
          </div>
        ) : isError ? (
          <ErrorState
            title="Could not load categories"
            message={error?.message}
            onRetry={refetch}
          />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No categories available yet"
            description="Categories created by the marketplace admin will appear here."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((cat, idx) => {
              const id = String(cat._id || cat.id || cat.slug);
              const isHeroTile = idx === 0 || idx === 5;

              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.045,
                    ease: EASE_OUT,
                  }}
                  className={cn(isHeroTile && "sm:col-span-2")}
                >
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat.slug || id)}`}
                    className="group relative flex h-48 flex-col justify-end overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift"
                  >
                    {cat.image ? (
                      <>
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          sizes={
                            isHeroTile
                              ? "(max-width: 768px) 100vw, 50vw"
                              : "(max-width: 768px) 50vw, 25vw"
                          }
                          unoptimized
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1410]/85 via-[#0c1410]/30 to-transparent" />
                      </>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-soft via-elevated to-accent-soft/50" />
                    )}

                    <div className="relative z-10 flex items-end justify-between gap-3">
                      <div className="space-y-1">
                        {!cat.image && (
                          <span className="mb-2 inline-flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                            <Tag className="size-4" aria-hidden="true" />
                          </span>
                        )}
                        <h3
                          className={cn(
                            "font-display text-xl font-bold leading-snug",
                            cat.image ? "text-white" : "text-foreground"
                          )}
                        >
                          {cat.name}
                        </h3>
                        {cat.description && (
                          <p
                            className={cn(
                              "line-clamp-1 text-xs",
                              cat.image ? "text-white/80" : "text-muted"
                            )}
                          >
                            {cat.description}
                          </p>
                        )}
                      </div>
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-1",
                          cat.image
                            ? "bg-white/20 text-white backdrop-blur-xs"
                            : "bg-primary text-primary-foreground"
                        )}
                      >
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
