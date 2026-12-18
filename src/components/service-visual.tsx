import { motion, useReducedMotion } from "motion/react";
import { BrainCircuit, Film, Layers, Megaphone, Monitor, Palette, Play, Smartphone, TrendingUp } from "lucide-react";

export function ServiceVisual({ serviceId }: { serviceId: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden rounded-sm border border-cream/12 bg-surface-charcoal p-4 sm:aspect-[4/3.4] sm:p-8">
      <div className="surface-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="brand-glow pointer-events-none absolute size-64 opacity-40" />

      {serviceId === "branding-identity" && (
        <div className="relative flex w-full max-w-sm flex-col gap-4">
          <div className="flex items-center justify-between border-b border-cream/15 pb-3">
            <span className="font-mono text-[11px] text-brand-gold uppercase">Identity System</span>
            <Palette className="size-4 text-brand-orange" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              animate={reduceMotion ? false : { y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex aspect-square flex-col justify-between rounded-sm border border-cream/15 bg-background p-3"
            >
              <span className="size-4 rounded-full bg-brand-orange" />
              <span className="font-mono text-[10px] text-cream/60">#FF6A00</span>
            </motion.div>
            <motion.div
              animate={reduceMotion ? false : { y: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="flex aspect-square flex-col justify-between rounded-sm border border-cream/15 bg-surface-graphite p-3"
            >
              <span className="font-display text-2xl font-extrabold text-cream">Aa</span>
              <span className="font-mono text-[10px] text-cream/60">Archivo</span>
            </motion.div>
            <motion.div
              animate={reduceMotion ? false : { y: [0, -4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="flex aspect-square flex-col justify-between rounded-sm border border-brand-orange/40 bg-brand-orange/15 p-3"
            >
              <span className="size-4 rotate-45 border border-brand-gold" />
              <span className="font-mono text-[10px] text-brand-gold">Mark</span>
            </motion.div>
          </div>
        </div>
      )}

      {serviceId === "digital-marketing-growth" && (
        <div className="relative w-full max-w-sm rounded-sm border border-cream/15 bg-background p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-cream/12 pb-3">
            <span className="font-mono text-[10px] text-brand-gold uppercase">Campaign Reach & Analytics</span>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4 text-brand-orange" aria-hidden="true" />
              <Megaphone className="size-3.5 text-cream/60" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-5 flex h-28 items-end gap-2.5">
            {[36, 52, 48, 68, 82, 95].map((height, index) => (
              <motion.div
                key={height}
                animate={reduceMotion ? false : { scaleY: [0.85, 1, 0.85] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: index * 0.25, ease: "easeInOut" }}
                style={{ height: `${height}%`, originY: 1 }}
                className={
                  index >= 4
                    ? "flex-1 rounded-t-xs bg-gradient-to-t from-brand-burnt to-brand-orange"
                    : "flex-1 rounded-t-xs bg-cream/15"
                }
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-cream/10 pt-3 font-mono text-[10px] text-cream/60">
            <span>SEO · Social · Paid</span>
            <span className="text-brand-gold">Audience Growth</span>
          </div>
        </div>
      )}

      {serviceId === "content-creation-production" && (
        <div className="relative w-full max-w-sm space-y-3">
          <div className="flex items-center justify-between border-b border-cream/12 pb-2.5">
            <span className="font-mono text-[10px] text-brand-gold uppercase">Production Timeline</span>
            <Film className="size-4 text-brand-orange" aria-hidden="true" />
          </div>
          <motion.div
            animate={reduceMotion ? false : { y: [-3, 3, -3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex aspect-video items-center justify-center rounded-sm border border-cream/15 bg-background"
          >
            <div className="flex size-12 items-center justify-center rounded-full border border-brand-orange/60 bg-brand-orange/15 text-brand-orange">
              <Play className="size-5 translate-x-0.5" aria-hidden="true" />
            </div>
            <span className="absolute left-3 top-3 font-mono text-[9px] text-cream/55">00:15 · REEL CUT</span>
          </motion.div>
          <div className="grid grid-cols-4 gap-1.5">
            {["Hook", "Story", "Motion", "CTA"].map((clip, i) => (
              <div
                key={clip}
                className={
                  i === 2
                    ? "rounded-xs border border-brand-orange/45 bg-brand-orange/20 px-2 py-1.5 font-mono text-[9px] text-brand-gold"
                    : "rounded-xs border border-cream/12 bg-background/80 px-2 py-1.5 font-mono text-[9px] text-cream/60"
                }
              >
                {clip}
              </div>
            ))}
          </div>
        </div>
      )}

      {serviceId === "website-design-development" && (
        <div className="relative w-full max-w-sm">
          <motion.div
            animate={reduceMotion ? false : { y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-sm border border-cream/15 bg-background p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-cream/12 pb-3">
              <div className="flex gap-1.5">
                <span className="size-2 rounded-full bg-brand-orange" />
                <span className="size-2 rounded-full bg-cream/25" />
                <span className="size-2 rounded-full bg-cream/25" />
              </div>
              <Monitor className="size-4 text-brand-orange" aria-hidden="true" />
            </div>
            <div className="mt-4 space-y-3">
              <div className="h-3 w-1/3 rounded-xs bg-brand-orange/80" />
              <div className="h-7 w-4/5 rounded-xs bg-cream/15" />
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="h-14 rounded-xs border border-cream/10 bg-surface-graphite" />
                <div className="h-14 rounded-xs border border-cream/10 bg-surface-graphite" />
                <div className="h-14 rounded-xs border border-brand-orange/30 bg-brand-orange/10" />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {serviceId === "ai-agents-automation" && (
        <div className="relative flex w-full max-w-sm flex-col items-center gap-5">
          <div className="flex w-full items-center justify-between">
            {["Trigger", "AI Agent", "Action"].map((node, index) => (
              <div key={node} className="flex flex-col items-center gap-2">
                <motion.div
                  animate={
                    reduceMotion
                      ? false
                      : {
                          scale: [1, 1.08, 1],
                          borderColor: ["rgba(255,106,0,0.3)", "rgba(255,150,64,0.85)", "rgba(255,106,0,0.3)"],
                        }
                  }
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.6 }}
                  className="flex size-14 items-center justify-center rounded-full border border-brand-orange/40 bg-background"
                >
                  <BrainCircuit className="size-5 text-brand-orange" aria-hidden="true" />
                </motion.div>
                <span className="font-mono text-[10px] text-cream/65 uppercase">{node}</span>
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent" />
          <div className="w-full rounded-sm border border-cream/12 bg-background/80 px-4 py-3 font-mono text-[11px] text-cream/70">
            <span className="text-brand-orange">●</span> Workflow active · Qualify → Route → Sync
          </div>
        </div>
      )}

      {serviceId === "mobile-app-development" && (
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={reduceMotion ? false : { y: [-5, 5, -5], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-44 rounded-2xl border border-cream/20 bg-background p-3.5 shadow-2xl"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-cream/20" />
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-brand-gold uppercase">App Shell</span>
                <Smartphone className="size-3.5 text-brand-orange" aria-hidden="true" />
              </div>
              <div className="h-16 rounded-md border border-brand-orange/35 bg-brand-orange/12 p-2.5">
                <div className="h-2 w-12 rounded-full bg-brand-orange" />
                <div className="mt-2 h-2 w-20 rounded-full bg-cream/25" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-12 rounded-md border border-cream/10 bg-surface-graphite" />
                <div className="h-12 rounded-md border border-cream/10 bg-surface-graphite" />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {serviceId === "ui-ux-product-design" && (
        <div className="relative flex w-full max-w-sm items-center justify-center">
          <motion.div
            animate={reduceMotion ? false : { x: [-4, 4, -4], y: [-3, 3, -3] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-56 rounded-sm border border-cream/15 bg-background/90 p-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-cream/12 pb-2.5">
              <span className="font-mono text-[10px] text-cream/60 uppercase">Wireframe → UI</span>
              <Layers className="size-4 text-brand-orange" aria-hidden="true" />
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2.5 w-2/3 rounded-xs bg-cream/20" />
              <div className="h-2.5 w-1/2 rounded-xs bg-brand-orange/60" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="h-10 rounded-xs border border-dashed border-cream/20" />
                <div className="h-10 rounded-xs border border-brand-orange/45 bg-brand-orange/15" />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
