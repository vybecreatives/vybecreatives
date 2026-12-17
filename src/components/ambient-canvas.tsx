import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type AmbientVariant = "hero" | "subtle" | "grid" | "work";

export function AmbientCanvas({
  variant = "subtle",
  className,
}: {
  variant?: AmbientVariant;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {(variant === "hero" || variant === "grid" || variant === "work") && (
        <div className="surface-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_35%,transparent_100%)]" />
      )}

      <motion.div
        animate={
          reduceMotion
            ? false
            : {
                scale: [1, 1.08, 1],
                opacity: variant === "hero" ? [0.48, 0.68, 0.48] : [0.25, 0.4, 0.25],
                x: [0, 18, 0],
                y: [0, -14, 0],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "brand-glow absolute",
          variant === "hero"
            ? "-right-32 top-[8%] size-[46rem]"
            : variant === "work"
              ? "left-1/2 top-1/2 size-[38rem] -translate-x-1/2 -translate-y-1/2"
              : "-right-24 -top-24 size-[32rem]",
        )}
      />

      {variant === "hero" && (
        <motion.div
          animate={
            reduceMotion
              ? false
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.18, 0.32, 0.18],
                  x: [0, -14, 0],
                  y: [0, 18, 0],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="brand-glow absolute -left-48 bottom-[6%] size-[34rem]"
        />
      )}
    </div>
  );
}
