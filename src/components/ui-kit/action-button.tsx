/** Botões da marca com microinterações (escala + brilho no hover). */
import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "brand" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60";

const variants: Record<Variant, string> = {
  brand:
    "bg-brand text-brand-foreground shadow-glow hover:brightness-110 hover:shadow-lift",
  outline:
    "border border-border bg-card text-foreground hover:border-foreground/25 hover:bg-secondary",
  ghost: "text-muted-foreground hover:text-foreground",
};

export function ActionButton({
  children,
  variant = "brand",
  className,
  size = "md",
  ...props
}: HTMLMotionProps<"button"> & {
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className={cn(
        base,
        variants[variant],
        size === "sm" && "px-4 py-2",
        size === "md" && "px-5 py-2.5",
        size === "lg" && "px-7 py-3.5 text-base",
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function ActionLink({
  children,
  variant = "brand",
  size = "md",
  className,
  ...props
}: HTMLMotionProps<"a"> & {
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <motion.a
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className={cn(
        base,
        variants[variant],
        size === "sm" && "px-4 py-2",
        size === "md" && "px-5 py-2.5",
        size === "lg" && "px-7 py-3.5 text-base",
        className,
      )}
      {...props}
    >
      {children}
    </motion.a>
  );
}
