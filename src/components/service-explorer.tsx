import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BrainCircuit, Layers, Monitor, Palette, Plus, Smartphone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Service, ServiceIconKey } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceIconKey, typeof Palette> = {
  palette: Palette,
  monitor: Monitor,
  brain: BrainCircuit,
  smartphone: Smartphone,
  layers: Layers,
};

export function ServiceExplorer({
  services,
  selectedId,
  onSelect,
}: {
  services: Service[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="border-t border-cream/15">
      {services.map((service) => {
        const open = selectedId === service.id;
        const Icon = iconMap[service.icon];
        return (
          <article
            key={service.id}
            className={cn(
              "border-b border-cream/15 transition-colors duration-500",
              open && "bg-surface-graphite/70",
            )}
          >
            <button
              type="button"
              onClick={() => onSelect(open ? "" : service.id)}
              aria-expanded={open}
              aria-controls={`service-panel-${service.id}`}
              className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 py-6 text-left sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:gap-6 sm:py-8"
            >
              <div className="flex items-center gap-3">
                <span className={cn("font-mono text-xs transition-colors", open ? "text-brand-orange" : "text-cream/45")}>
                  {service.number}
                </span>
                <Icon
                  className={cn(
                    "hidden size-4 transition-transform duration-300 group-hover:scale-110 sm:block",
                    open ? "text-brand-orange" : "text-cream/40 group-hover:text-brand-gold",
                  )}
                  aria-hidden="true"
                />
              </div>
              <div>
                <span className="block font-display text-[clamp(1.35rem,2.8vw,2.9rem)] font-semibold leading-none tracking-[-0.045em] text-cream transition-transform duration-500 group-hover:translate-x-2">
                  {service.title}
                </span>
                <span className="mt-2 block text-xs text-cream/50 sm:text-sm">{service.tagline}</span>
              </div>
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:size-12",
                  open ? "border-brand-orange bg-brand-orange text-ink" : "border-cream/20 text-cream group-hover:border-brand-orange/60",
                )}
              >
                <Plus className="size-4" aria-hidden="true" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={`service-panel-${service.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.25 } }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 pl-[2.5rem] pr-2 sm:grid-cols-12 sm:pl-[7rem] lg:pb-12">
                    <div className="space-y-4 sm:col-span-5">
                      <p className="text-sm leading-6 text-cream/70">{service.description}</p>
                      <p className="text-xs leading-6 text-cream/50">{service.problemSolved}</p>
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                          to="/contact"
                          search={{ service: service.title }}
                          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-orange px-5 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-brand-gold"
                        >
                          Let’s Talk <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                        <Link
                          to="/services"
                          search={{ service: service.id }}
                          className="text-xs font-semibold tracking-[0.1em] text-cream/65 uppercase transition-colors hover:text-brand-gold"
                        >
                          Explore Service
                        </Link>
                      </div>
                    </div>
                    <ul className="grid gap-x-6 gap-y-3 sm:col-span-7 sm:grid-cols-2">
                      {service.items.map((item, index) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.03 }}
                          className="flex items-center gap-3 border-b border-cream/10 pb-3 text-sm text-cream/75"
                        >
                          <span className="size-1.5 shrink-0 rounded-full bg-brand-orange" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
