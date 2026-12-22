import { cn } from "@/lib/cn";

export default function Card({
  children,
  hover = false,
  padded = true,
  className,
  as: Component = "div",
  ...rest
}) {
  return (
    <Component
      className={cn(
        "rounded-2xl border border-border bg-surface shadow-soft",
        padded && "p-5 sm:p-6",
        hover &&
          "transition-[transform,border-color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift",
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
