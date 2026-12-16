import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { processSteps } from "@/lib/content";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function ProcessSection({ light = false }: { light?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 75%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section ref={section} className={light ? "bg-cream py-24 text-ink sm:py-36" : "bg-background py-24 text-cream sm:py-36"}>
      <div className="shell">
        <SectionHeading eyebrow="( Our process )" title={<>From the first idea<br />to the final experience.</>} copy="A clear, collaborative path from what you imagine to what your audience experiences." light={!light} />
        <div className="relative mt-20 sm:mt-28">
          <div className={light ? "absolute left-0 right-0 top-5 hidden h-px bg-ink/15 lg:block" : "absolute left-0 right-0 top-5 hidden h-px bg-cream/15 lg:block"} />
          <motion.div style={{ scaleX: progress }} className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-brand-orange lg:block" />
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.09} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 lg:block">
                <div className="relative z-10 flex size-10 items-center justify-center rounded-full border border-brand-orange bg-brand-orange font-mono text-[11px] font-bold text-ink">{step.number}</div>
                <div className="lg:mt-12">
                  <h3 className="font-display text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">{step.title}</h3>
                  <p className={light ? "mt-4 max-w-xs text-sm leading-6 text-ink/60" : "mt-4 max-w-xs text-sm leading-6 text-cream/55"}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
