import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type AmbientVariant = "hero" | "about" | "services" | "process" | "work" | "contact" | "grid";

export function AmbientCanvas({
  variant = "hero",
  className,
}: {
  variant?: AmbientVariant;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {/* Perspective architectural grid for hero, services, and work */}
      {(variant === "hero" || variant === "services" || variant === "work" || variant === "grid") && (
        <motion.div
          animate={
            reduceMotion
              ? false
              : {
                  backgroundPosition: ["0px 0px", "72px 72px"],
                }
          }
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className={cn(
            "surface-grid absolute inset-0",
            variant === "hero"
              ? "opacity-75 [mask-image:radial-gradient(ellipse_85%_75%_at_60%_35%,#000_30%,transparent_100%)]"
              : "opacity-45 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_25%,transparent_100%)]",
          )}
        />
      )}

      {/* Primary ambient orange light */}
      <motion.div
        animate={
          reduceMotion
            ? false
            : {
                scale: [1, 1.12, 1],
                opacity: variant === "hero" ? [0.45, 0.72, 0.45] : variant === "contact" ? [0.2, 0.32, 0.2] : [0.28, 0.46, 0.28],
                x: [0, 26, -10, 0],
                y: [0, -20, 10, 0],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "brand-glow absolute",
          variant === "hero"
            ? "-right-24 top-[6%] size-[48rem]"
            : variant === "work"
              ? "left-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2"
              : variant === "about"
                ? "-left-32 top-[15%] size-[38rem]"
                : "-right-28 -top-28 size-[34rem]",
        )}
      />

      {/* Secondary counter-drifting light layer */}
      {(variant === "hero" || variant === "about" || variant === "work") && (
        <motion.div
          animate={
            reduceMotion
              ? false
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.16, 0.32, 0.16],
                  x: [0, -24, 12, 0],
                  y: [0, 22, -12, 0],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className={cn(
            "brand-glow absolute",
            variant === "hero"
              ? "-left-40 bottom-[4%] size-[36rem]"
              : variant === "about"
                ? "-right-24 bottom-[10%] size-[32rem]"
                : "right-[10%] top-[15%] size-[28rem]",
          )}
        />
      )}

      {/* Cinematic diagonal light beam for hero and process */}
      {(variant === "hero" || variant === "process") && (
        <motion.div
          animate={
            reduceMotion
              ? false
              : {
                  opacity: [0.06, 0.16, 0.06],
                  x: ["-8%", "8%", "-8%"],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/2 left-1/4 h-[200%] w-64 -rotate-25 bg-gradient-to-r from-transparent via-brand-orange/25 to-transparent blur-3xl"
        />
      )}

      {/* Subtle dimensional geometric planes on desktop */}
      {variant === "hero" && (
        <div className="hidden lg:block">
          <motion.div
            animate={reduceMotion ? false : { y: [-12, 12, -12], rotate: [12, 16, 12] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[10%] top-[20%] size-72 rounded-sm border border-cream/10 bg-gradient-to-br from-brand-orange/10 via-transparent to-transparent backdrop-blur-[2px]"
          />
          <motion.div
            animate={reduceMotion ? false : { y: [10, -14, 10], rotate: [-8, -12, -8] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute right-[18%] top-[34%] size-52 rounded-sm border border-brand-orange/20 bg-background/40 backdrop-blur-xs"
          />
        </div>
      )}
    </div>
  );
}
