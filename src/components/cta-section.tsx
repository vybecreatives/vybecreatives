import { BrandIcon } from "@/components/brand";
import { ButtonLink, Reveal } from "@/components/motion-primitives";

export function CtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-orange py-24 text-ink sm:py-36">
      <BrandIcon className="pointer-events-none absolute -right-28 -top-16 -z-10 w-[32rem] opacity-10 mix-blend-multiply" />
      <div className="shell">
        <Reveal>
          <p className="eyebrow text-ink/55">( Your move )</p>
          <h2 className="display-section mt-8 max-w-6xl">Your next big idea<br />starts here.</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 border-t border-ink/20 pt-8 lg:grid-cols-12 lg:items-center">
          <p className="max-w-md text-base leading-7 text-ink/65 lg:col-span-5">Have a vision in mind? Let’s turn it into something extraordinary.</p>
          <div className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
            <ButtonLink to="/contact" variant="dark">Start a project</ButtonLink>
            <ButtonLink to="/contact" variant="outline-dark">Let’s talk</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
