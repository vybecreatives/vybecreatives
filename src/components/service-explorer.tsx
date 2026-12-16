import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Service } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ServiceExplorer({ services, selectedId, onSelect, light = false }: { services: Service[]; selectedId: string; onSelect: (id: string) => void; light?: boolean }) {
  return (
    <div className={cn("border-t", light ? "border-ink/15" : "border-cream/15")}>
      {services.map((service) => {
        const open = selectedId === service.id;
        return (
          <article key={service.id} className={cn("border-b transition-colors duration-500", light ? "border-ink/15" : "border-cream/15", open && (light ? "bg-brand-orange/8" : "bg-brand-orange/10"))}>
            <button
              type="button"
              onClick={() => onSelect(open ? "" : service.id)}
              aria-expanded={open}
              aria-controls={`service-panel-${service.id}`}
              className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 py-6 text-left sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:gap-6 sm:py-8"
            >
              <span className={cn("font-mono text-xs transition-colors", open ? "text-brand-orange" : light ? "text-ink/40" : "text-cream/35")}>{service.number}</span>
              <span className={cn("font-display text-[clamp(1.35rem,3vw,3.25rem)] font-semibold leading-none tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-2", light ? "text-ink" : "text-cream")}>{service.title}</span>
              <motion.span animate={{ rotate: open ? 45 : 0 }} className={cn("flex size-9 shrink-0 items-center justify-center rounded-full border sm:size-12", open ? "border-brand-orange bg-brand-orange text-ink" : light ? "border-ink/20 text-ink" : "border-cream/20 text-cream")}>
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
                  transition={{ height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.3 } }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-9 pl-[3.25rem] pr-2 sm:grid-cols-12 sm:pl-[6.5rem] lg:pb-12">
                    <div className="sm:col-span-4">
                      <p className={cn("max-w-sm text-sm leading-6", light ? "text-ink/60" : "text-cream/55")}>{service.description}</p>
                      <Link to="/contact" search={{ service: service.title }} className={cn("mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase", light ? "text-ink" : "text-cream")}>
                        Discuss this service <ArrowDownRight className="size-4 text-brand-orange" aria-hidden="true" />
                      </Link>
                    </div>
                    <ul className="grid gap-x-6 gap-y-3 sm:col-span-8 sm:grid-cols-2">
                      {service.items.map((item, index) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.035 }}
                          className={cn("flex items-center gap-3 border-b pb-3 text-sm", light ? "border-ink/10 text-ink/75" : "border-cream/10 text-cream/70")}
                        >
                          <span className="size-1 shrink-0 rounded-full bg-brand-orange" />{item}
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
