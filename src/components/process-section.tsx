import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Code, Compass, PenTool, Rocket, Search } from "lucide-react";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { processSteps, type ProcessIconKey } from "@/lib/content";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

const processIconMap: Record<ProcessIconKey, typeof Search> = {
  search: Search,
  compass: Compass,
  pen: PenTool,
  code: Code,
  rocket: Rocket,
};

export function ProcessSection({ detailed = false }: { detailed?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 75%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section ref={section} className="relative overflow-hidden border-t border-cream/10 bg-background py-24 text-cream sm:py-32">
      <AmbientCanvas variant="process" />
      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="( How we work )"
            title={
              <>
                Five stages from idea
                <br />
                to <span className="text-gradient-brand">launch.</span>
              </>
            }
            copy="A clear, collaborative workflow designed to keep every creative and technical decision aligned."
          />
          {!detailed ? (
            <Link
              to="/process"
              className="group inline-flex shrink-0 items-center gap-2 self-start text-xs font-bold tracking-[0.12em] text-brand-gold uppercase hover:text-brand-orange lg:self-end"
            >
              See How We Work <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <div className="relative mt-20 sm:mt-24">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-cream/15 lg:block" />
          <motion.div style={{ scaleX: progress }} className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-brand-orange lg:block" />

          <div className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => {
              const Icon = processIconMap[step.icon];
              return (
                <Reveal key={step.number} delay={index * 0.07} className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-5 lg:block">
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full border border-brand-orange bg-brand-orange font-mono text-[11px] font-bold text-ink shadow-[0_0_20px_-4px_rgba(255,106,0,0.65)] transition-transform duration-300 group-hover:scale-110">
                      {step.number}
                    </div>
                    <Icon className="hidden size-4 text-cream/45 transition-colors group-hover:text-brand-gold lg:block" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 lg:mt-10">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-cream sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-cream/60">{step.summary}</p>
                    {detailed ? (
                      <div className="mt-6 space-y-4 border-t border-cream/12 pt-5">
                        <div>
                          <p className="eyebrow text-cream/40">Focus</p>
                          <ul className="mt-2.5 space-y-1.5 text-xs leading-5 text-cream/65">
                            {step.activities.map((activity) => (
                              <li key={activity} className="flex items-center gap-2">
                                <span className="size-1 shrink-0 rounded-full bg-brand-orange" />
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-sm border border-cream/10 bg-surface-charcoal p-3">
                          <p className="eyebrow text-brand-gold">Output</p>
                          <p className="mt-1.5 text-xs leading-5 text-cream/75">{step.output}</p>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
