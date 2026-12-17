import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { ButtonLink, Reveal, SectionHeading } from "@/components/motion-primitives";
import { ServiceExplorer } from "@/components/service-explorer";
import { ProjectCard } from "@/components/project-card";
import { WhySection } from "@/components/why-section";
import { ProcessSection } from "@/components/process-section";
import { CtaSection } from "@/components/cta-section";
import { capabilitiesMatrix, projects, services, studioVisuals } from "@/lib/content";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Vybe Creatives | Creative & Digital Studio in Bangalore",
      description:
        "Vybe Creatives is an independent creative technology studio in BTM Layout, Bengaluru crafting brand identities, websites, UI/UX, AI agents, and mobile apps.",
      path: "/",
      ogTitle: "Vybe Creatives — Creative Thinking. Distinctive Design. Intelligent Technology.",
      ogDescription:
        "Creative technology studio in Bengaluru helping founders and growing businesses build brands, websites, AI workflows, and digital products.",
    }),
  component: HomePage,
});

function HomePage() {
  const [selectedService, setSelectedService] = useState(services[0]?.id ?? "");

  return (
    <>
      <Hero />

      <section id="introduction" className="border-b border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brand-gold">( Who we are )</p>
            <Reveal className="mt-8">
              <h2 className="display-section text-cream">
                More than a creative studio.
                <br />
                <span className="text-gradient-brand">A different way to build.</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 border-t border-cream/12 pt-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-cream/70">
                Vybe Creatives operates at the intersection of brand identity, digital product craft, and practical technology—from our studio in BTM Layout, Bengaluru.
              </p>
              <p className="text-base leading-7 text-cream/60">
                Instead of splitting strategy, design, web engineering, and AI automation across disconnected vendors, we bring them into one focused partnership.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink to="/about" variant="outline-light">Our Story</ButtonLink>
              <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
            </div>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-surface-graphite">
              <img
                src={studioVisuals.perspectiveShowcase.src}
                alt={studioVisuals.perspectiveShowcase.alt}
                width={studioVisuals.perspectiveShowcase.width}
                height={studioVisuals.perspectiveShowcase.height}
                loading="lazy"
                className="aspect-[4/4.6] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-6">
                <p className="font-mono text-[11px] tracking-[0.12em] text-brand-gold uppercase">
                  Creative thinking · Distinctive design · Intelligent technology
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-24 text-cream sm:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="( What we do )"
            title={
              <>
                Six disciplines.
                <br />
                <span className="text-gradient-brand">One connected studio.</span>
              </>
            }
            copy="Open any capability below to see how we help brands launch, modernise, and automate."
          />
          <div className="mt-14 sm:mt-20">
            <ServiceExplorer services={services} selectedId={selectedService} onSelect={setSelectedService} />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/services" variant="outline-light">Explore All Services</ButtonLink>
          </div>
        </div>
      </section>

      <WhySection />

      <section className="border-t border-cream/10 bg-background py-24 text-cream sm:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="( What we can build )"
            title={
              <>
                Where brand craft meets
                <br />
                <span className="text-gradient-brand">working systems.</span>
              </>
            }
            copy="How our creative and technical capabilities come together to take an idea from concept to production."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {capabilitiesMatrix.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * 0.06}
                className="group flex flex-col justify-between rounded-sm border border-cream/12 bg-surface-charcoal p-7 transition-colors duration-300 hover:border-brand-orange/45 sm:p-9"
              >
                <div>
                  <span className="font-mono text-xs text-brand-orange">{item.number}</span>
                  <h3 className="mt-6 font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-cream sm:text-3xl">
                    {item.from}{" "}
                    <span className="text-brand-gold">{item.to}</span>
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-6 text-cream/60">{item.description}</p>
                </div>
                <Link
                  to="/services"
                  search={{ service: item.serviceId }}
                  className="mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-cream/75 uppercase transition-colors group-hover:text-brand-gold"
                >
                  Explore capability <ArrowUpRight className="size-4 text-brand-orange" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <div className="shell">
          {projects.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="( Our work )"
                title={
                  <>
                    Built with purpose.
                    <br />
                    <span className="text-gradient-brand">Made to stand apart.</span>
                  </>
                }
              />
              <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
                {projects.slice(0, 4).map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    className={index % 2 === 1 ? "md:mt-16" : ""}
                  />
                ))}
              </div>
              <div className="mt-14 flex justify-center">
                <ButtonLink to="/work" variant="outline-light">View Our Work</ButtonLink>
              </div>
            </>
          ) : (
            <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="eyebrow text-brand-gold">( Our work / Archive in progress )</p>
                <Reveal className="mt-6">
                  <h2 className="display-section text-cream">
                    Good things are
                    <br />
                    <span className="text-gradient-brand">in the making.</span>
                  </h2>
                </Reveal>
                <p className="mt-6 max-w-lg text-base leading-7 text-cream/65">
                  We’re shaping the next collection of ideas, experiences, and digital products. Our work will be here soon—curated honestly, without placeholder case studies.
                </p>
                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream/12 pt-6">
                  {[
                    ["01", "Brand Systems"],
                    ["02", "Web & Product"],
                    ["03", "AI & Mobile"],
                  ].map(([slot, label]) => (
                    <div key={slot} className="border-l border-cream/15 pl-3">
                      <span className="font-mono text-[11px] text-brand-orange">{slot}</span>
                      <p className="mt-1 text-xs font-medium text-cream/70">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink to="/work" variant="outline-light">Visit Our Work</ButtonLink>
                  <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
                </div>
              </div>

              <Reveal delay={0.12} className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-surface-graphite p-3">
                  <img
                    src={studioVisuals.portfolioTeaser.src}
                    alt={studioVisuals.portfolioTeaser.alt}
                    width={studioVisuals.portfolioTeaser.width}
                    height={studioVisuals.portfolioTeaser.height}
                    loading="lazy"
                    className="aspect-[16/11] w-full rounded-sm object-cover opacity-85"
                  />
                  <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-[11px] text-cream/55">
                    <span>ARCHIVE / UPCOMING RELEASES</span>
                    <span className="text-brand-gold">BENGALURU STUDIO</span>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      <ProcessSection />
      <CtaSection />
    </>
  );
}
