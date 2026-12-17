import { BrandIcon } from "@/components/brand";
import { ButtonLink, Reveal } from "@/components/motion-primitives";

export function CtaSection() {
  return (
    <section className="relative isolate overflow-hidden border-t border-cream/12 bg-surface-graphite py-24 text-cream sm:py-32">
      <div className="brand-glow pointer-events-none absolute -right-24 -top-24 size-[34rem] opacity-55" />
      <BrandIcon className="pointer-events-none absolute -bottom-16 right-4 -z-10 w-[26rem] opacity-[0.07]" />
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow text-brand-gold">( Next step )</p>
          <h2 className="display-section mt-6 max-w-5xl text-cream">
            Have something in mind?
            <br />
            <span className="text-gradient-brand">Let’s give it a VYBE.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 border-t border-cream/15 pt-8 lg:grid-cols-12 lg:items-center">
          <p className="max-w-xl text-base leading-7 text-cream/65 lg:col-span-6">
            From building distinctive brands and planning digital marketing campaigns to creating compelling content, developing websites and mobile apps, designing digital products, and automating workflows with AI—we bring creative ideas and technology together to help businesses move forward.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
            <ButtonLink to="/services" variant="outline-light">Explore Services</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
