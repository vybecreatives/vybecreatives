import { createFileRoute } from "@tanstack/react-router";
import { CtaSection } from "@/components/cta-section";
import { ButtonLink, PageHero, Reveal } from "@/components/motion-primitives";
import { ProcessSection } from "@/components/process-section";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/process")({
  head: () =>
    buildPageHead({
      title: "Our Creative & Digital Development Process | Vybe Creatives",
      description:
        "Discover, Define, Design, Develop, and Deliver & Evolve: how Vybe Creatives takes brand, web, AI, and mobile projects from idea to launch.",
      path: "/process",
      ogTitle: "Our Process — Vybe Creatives",
      ogDescription:
        "A five-stage creative and digital development process built for clarity, collaboration, and dependable execution.",
    }),
  component: ProcessPage,
});

function ProcessPage() {
  const breadcrumb = JSON.stringify(
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Process", path: "/process" },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <PageHero
        ambient="process"
        eyebrow="Process / Clear from day one"
        title={
          <>
            From the first idea
            <br />
            <span className="text-gradient-brand">to the final experience.</span>
          </>
        }
        copy="A thoughtful process keeps the work ambitious, communication transparent, and every creative or technical decision connected to your goal."
      />

      <ProcessSection detailed />

      <section className="border-t border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-brand-gold">( Adapted to your scope )</p>
            <h2 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-cream sm:text-4xl">
              Every project moves at the pace its scope demands.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-2xl text-base leading-7 text-cream/70">
              A focused landing page, a full brand identity system, and a custom AI-integrated mobile product do not share the same timeline. Instead of forcing one rigid schedule onto every engagement, we adapt these five stages to your actual goals, feedback cadence, and technical complexity.
            </p>
            <div className="mt-10 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-3">
              {[
                ["Shared clarity", "Scope, milestones, and deliverables are aligned before production begins."],
                ["Direct collaboration", "You work closely with the people shaping the design and code—no layers of translation."],
                ["Built to evolve", "Clean handovers and modular foundations make future updates straightforward."],
              ].map(([title, text], index) => (
                <Reveal key={title} delay={index * 0.06}>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-cream">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-cream/60">{text}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
