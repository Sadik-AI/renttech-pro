import * as React from "react";
import { motion, HTMLMotionProps } from "motion/react";
import { cn } from "@/src/lib/utils";

interface CardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "glass" | "outline";
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-white dark:bg-zinc-900 shadow-sm border border-zinc-100 dark:border-zinc-800",
      glass: "glass",
      outline: "border border-zinc-200 dark:border-zinc-800",
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "rounded-3xl overflow-hidden",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export { Card };
