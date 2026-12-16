import { differentiators } from "@/lib/content";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function WhySection() {
  return (
    <section className="bg-background py-24 text-cream sm:py-36">
      <div className="shell">
        <SectionHeading eyebrow="( Why Vybe )" title={<>Why settle<br />for <span className="text-gradient-brand">ordinary?</span></>} light />
        <div className="mt-20 grid border-t border-cream/15 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {differentiators.map((item, index) => (
            <Reveal key={item.number} delay={(index % 3) * 0.07} className="group border-b border-cream/15 py-8 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 lg:py-10 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n)]:pl-8 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n+2)]:border-r lg:[&:nth-child(3n+2)]:px-8">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-brand-orange">{item.number}</span>
                <span className="size-2 rounded-full bg-cream/15 transition-colors duration-300 group-hover:bg-brand-orange" />
              </div>
              <h3 className="mt-12 font-display text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{item.title}</h3>
              <p className="mt-4 max-w-xs text-sm leading-6 text-cream/50">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
