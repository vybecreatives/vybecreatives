import { differentiators } from "@/lib/content";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function WhySection() {
  return (
    <section className="border-t border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="( Why Vybe )"
          title={
            <>
              Creative craft meets
              <br />
              <span className="text-gradient-brand">technical rigour.</span>
            </>
          }
          copy="We don’t separate brand thinking from engineering. One studio, one direction, built around real business outcomes."
        />
        <div className="mt-16 grid border-t border-cream/15 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {differentiators.map((item, index) => (
            <Reveal
              key={item.number}
              delay={(index % 3) * 0.06}
              className="group border-b border-cream/15 py-8 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 lg:py-10 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n)]:pl-8 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n+2)]:border-r lg:[&:nth-child(3n+2)]:px-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-brand-orange">{item.number}</span>
                <span className="size-2 rounded-full bg-cream/15 transition-colors duration-300 group-hover:bg-brand-orange" />
              </div>
              <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.04em] text-cream sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 max-w-xs text-sm leading-6 text-cream/60">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
