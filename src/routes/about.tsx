import { createFileRoute } from "@tanstack/react-router";
import { BrandIcon } from "@/components/brand";
import { CtaSection } from "@/components/cta-section";
import { ButtonLink, PageHero, Reveal, SectionHeading } from "@/components/motion-primitives";
import { WhySection } from "@/components/why-section";
import { aboutBeliefs, approachPillars, audienceGroups, services } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About Vybe Creatives | Creative Studio in Bengaluru",
      description:
        "Vybe Creatives is a creative technology studio in BTM Layout, Bengaluru uniting brand identity, web engineering, UI/UX, AI agents, and mobile apps.",
      path: "/about",
      ogTitle: "About Vybe Creatives — Different Thinking. Distinctive Outcomes.",
      ogDescription:
        "Discover the philosophy, principles, and connected approach behind Vybe Creatives in Bengaluru.",
    }),
  component: AboutPage,
});

function AboutPage() {
  const breadcrumb = JSON.stringify(
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <PageHero
        eyebrow="About Vybe / BTM Layout, Bengaluru"
        title={
          <>
            Different thinking.
            <br />
            <span className="text-gradient-brand">Distinctive outcomes.</span>
          </>
        }
        copy="Vybe Creatives exists at the intersection of creativity, design, and technology—helping ambitious businesses build brands and digital systems that stand apart."
      />

      <section className="bg-surface-charcoal py-24 text-cream sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brand-gold">( The meaning of Vybe )</p>
            <Reveal className="mt-6">
              <h2 className="font-display text-[clamp(2.2rem,4.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-cream">
                Inspired by the feeling a brand leaves behind.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-cream/70">
                Vybe is our take on <span className="text-cream font-medium">vibe</span>—the energy, clarity, and emotion people associate with a brand or digital product from the very first interaction.
              </p>
              <p className="text-base leading-7 text-cream/60">
                From our studio in BTM Layout, Bengaluru, we pair sharp visual taste with practical engineering so ideas don’t stay stuck in slide decks—they launch, perform, and scale.
              </p>
            </div>
          </div>
          <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-sm border border-cream/12 bg-background lg:col-span-5">
            <div className="brand-glow absolute size-[28rem] opacity-55" />
            <BrandIcon className="relative w-60 max-w-[70%]" />
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-background py-24 text-cream sm:py-32">
        <div className="shell">
          <p className="eyebrow text-brand-gold">( What we believe )</p>
          <div className="mt-10 border-t border-cream/15">
            {aboutBeliefs.map((line, index) => (
              <Reveal key={line} delay={index * 0.05} className="grid items-center gap-4 border-b border-cream/15 py-6 sm:grid-cols-[4rem_minmax(0,1fr)] sm:py-8">
                <span className="font-mono text-xs text-brand-orange">0{index + 1}</span>
                <p className="font-display text-[clamp(1.6rem,3.6vw,3.4rem)] font-semibold leading-tight tracking-[-0.045em] text-cream">
                  {line}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-surface-graphite py-24 text-cream sm:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="( Our connected approach )"
            title={
              <>
                Think. Create.
                <br />
                <span className="text-gradient-brand">Build. Evolve.</span>
              </>
            }
            copy="Brand strategy, interface design, software engineering, and AI automation belong in the same conversation."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approachPillars.map((pillar, index) => (
              <Reveal
                key={pillar.number}
                delay={index * 0.06}
                className="rounded-sm border border-cream/12 bg-background p-7"
              >
                <span className="font-mono text-xs text-brand-orange">{pillar.number}</span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.04em] text-cream">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-cream/60">{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhySection />

      <section className="border-t border-cream/10 bg-background py-24 text-cream sm:py-32">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-brand-gold">( What we work on )</p>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.045em] text-cream sm:text-4xl">
              Core studio capabilities.
            </h2>
            <ul className="mt-8 divide-y divide-cream/12 border-y border-cream/12">
              {services.map((service) => (
                <li key={service.id} className="flex items-center justify-between gap-4 py-4 text-sm text-cream/75">
                  <span>{service.title}</span>
                  <span className="font-mono text-xs text-brand-orange">{service.number}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow text-brand-gold">( Who we work with )</p>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.045em] text-cream sm:text-4xl">
              Built for teams moving forward.
            </h2>
            <ul className="mt-8 divide-y divide-cream/12 border-y border-cream/12">
              {audienceGroups.map((group) => (
                <li key={group} className="flex items-center gap-3 py-4 text-sm text-cream/75">
                  <span className="size-1.5 shrink-0 rounded-full bg-brand-orange" />
                  {group}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink to="/services" variant="outline-light">Explore Services</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
