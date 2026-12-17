import { motion, useReducedMotion } from "motion/react";
import { BrainCircuit, Film, Layers, Megaphone, Monitor, Palette, Smartphone } from "lucide-react";
import type { ServiceIconKey } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceIconKey, typeof Palette> = {
  palette: Palette,
  megaphone: Megaphone,
  film: Film,
  monitor: Monitor,
  brain: BrainCircuit,
  smartphone: Smartphone,
  layers: Layers,
};

export function AnimatedServiceIcon({
  icon,
  active = false,
  className,
}: {
  icon: ServiceIconKey;
  active?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = iconMap[icon];

  const hoverAnim = reduceMotion
    ? {}
    : icon === "palette"
      ? { rotate: [0, -10, 8, 0], scale: 1.12 }
      : icon === "megaphone"
        ? { rotate: [0, -12, 6, 0], y: -2, scale: 1.12 }
        : icon === "film"
          ? { scale: [1, 1.15, 1.08], rotate: 4 }
          : icon === "monitor"
            ? { y: [-2, 0, -2], scale: 1.1 }
            : icon === "brain"
              ? { scale: [1, 1.16, 1.08], rotate: [0, 6, -6, 0] }
              : icon === "smartphone"
                ? { rotate: [0, -6, 6, 0], y: -2 }
                : { y: [-2, 2, 0], scale: 1.12 };

  return (
    <motion.span
      whileHover={hoverAnim}
      animate={active && !reduceMotion ? { scale: [1, 1.08, 1] } : false}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
        active
          ? "border-brand-orange/60 bg-brand-orange/15 text-brand-orange shadow-[0_0_16px_-4px_rgba(255,106,0,0.5)]"
          : "border-cream/15 bg-surface-graphite/70 text-cream/65 group-hover:border-brand-orange/45 group-hover:text-brand-gold",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
    </motion.span>
  );
}
