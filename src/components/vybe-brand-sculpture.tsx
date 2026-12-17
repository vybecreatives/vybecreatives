import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { BrandIcon } from "@/components/brand";
import { cn } from "@/lib/utils";

export function VybeBrandSculpture({
  className,
  size = "md",
  interactive = true,
}: {
  className?: string;
  size?: "md" | "lg";
  interactive?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || reduceMotion || e.pointerType === "touch") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const dim = size === "lg" ? "h-[24rem] sm:h-[29rem]" : "h-[20rem] sm:h-[24rem]";

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-sm border border-cream/12 bg-surface-graphite/70 [perspective:1100px]",
        dim,
        className,
      )}
    >
      <div className="surface-grid pointer-events-none absolute inset-0 opacity-60" />

      <motion.div
        animate={reduceMotion ? false : { scale: [1, 1.1, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="brand-glow pointer-events-none absolute size-72"
      />

      <motion.div
        animate={reduceMotion ? false : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute size-64 rounded-full border border-cream/10 sm:size-76"
      >
        <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand-orange shadow-[0_0_12px_var(--brand-orange)]" />
      </motion.div>

      <motion.div
        animate={reduceMotion ? false : { rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute size-48 rounded-full border border-brand-orange/25 sm:size-56"
      >
        <span className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand-gold" />
      </motion.div>

      <motion.div
        {...(reduceMotion ? {} : { style: { rotateX, rotateY, transformStyle: "preserve-3d" } })}
        animate={reduceMotion ? false : { y: [-6, 6, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex size-40 items-center justify-center rounded-2xl border border-cream/15 bg-background/80 p-7 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_40px_-12px_rgba(255,106,0,0.35)] backdrop-blur-md sm:size-48"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,rgba(255,150,64,0.16)_0%,transparent_48%,rgba(255,106,0,0.08)_100%)]"
          aria-hidden="true"
        />
        <BrandIcon eager className="relative h-auto w-28 drop-shadow-[0_10px_24px_rgba(255,106,0,0.3)] sm:w-32" />
      </motion.div>
    </div>
  );
}
