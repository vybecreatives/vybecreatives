import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { Hero } from "@/components/hero";
import { ButtonLink, DepthStage, Reveal, SectionHeading } from "@/components/motion-primitives";
import { ServiceExplorer } from "@/components/service-explorer";
import { ProjectCard } from "@/components/project-card";
import { WhySection } from "@/components/why-section";
import { ProcessSection } from "@/components/process-section";
import { CtaSection } from "@/components/cta-section";
import { capabilitiesMatrix, projects, services } from "@/lib/content";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Vybe Creatives | Creative Studio in Bangalore",
      description:
        "Vybe Creatives is a creative studio in Bangalore offering branding, digital marketing, content creation, website development, AI automation and mobile app solutions.",
      path: "/",
      ogTitle: "Vybe Creatives | Creative Studio in Bangalore",
      ogDescription:
        "Vybe Creatives is a creative studio in Bangalore offering branding, digital marketing, content creation, website development, AI automation and mobile app solutions.",
    }),
  component: HomePage,
});

function HomePage() {
  const [selectedService, setSelectedService] = useState(services[0]?.id ?? "");

  return (
    <>
      <Hero />

      <section id="introduction" className="relative overflow-hidden border-b border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <AmbientCanvas variant="about" />
        <div className="shell relative">
          <DepthStage>
            <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow text-brand-gold">( Who we are )</p>
                <Reveal className="mt-8">
                  <h2 className="display-section text-cream">
                    More than a studio.
                    <br />
                    <span className="text-gradient-brand">A different way to build.</span>
                  </h2>
                </Reveal>
                <div className="mt-10 grid gap-6 border-t border-cream/12 pt-8 sm:grid-cols-2">
                  <p className="text-base leading-7 text-cream/70">
                    Vybe Creatives unites brand identity, digital marketing, content production, and product engineering in one cohesive partnership.
                  </p>
                  <p className="text-base leading-7 text-cream/60">
                    No disconnected vendors or fragmented handoffs—every idea moves clearly from concept to launch.
                  </p>
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink to="/about" variant="outline-light">Our Story</ButtonLink>
                  <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
                </div>
              </div>

              <Reveal delay={0.12} className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-background/80 p-7 sm:p-9">
                  <div className="surface-grid pointer-events-none absolute inset-0 opacity-45" />
                  <div className="relative space-y-6">
                    <div className="flex items-center justify-between border-b border-cream/12 pb-4">
                      <span className="font-mono text-[11px] text-brand-gold uppercase">Connected Disciplines</span>
                      <span className="size-2 rounded-full bg-brand-orange" />
                    </div>
                    {[
                      ["01", "Creative Direction", "Identity, voice & visual systems"],
                      ["02", "Growth & Content", "Marketing, reels & campaigns"],
                      ["03", "Digital Engineering", "Websites, AI agents & mobile apps"],
                    ].map(([num, title, sub]) => (
                      <div key={num} className="flex items-start gap-4 border-b border-cream/10 pb-4 last:border-b-0 last:pb-0">
                        <span className="font-mono text-xs text-brand-orange">{num}</span>
                        <div>
                          <p className="font-display text-lg font-semibold text-cream">{title}</p>
                          <p className="mt-1 text-xs text-cream/55">{sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </DepthStage>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-24 text-cream sm:py-32">
        <AmbientCanvas variant="services" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="( What we do )"
            title={
              <>
                Creative thinking. Bold ideas.
                <br />
                <span className="text-gradient-brand">Digital experiences.</span>
              </>
            }
            copy="From building distinctive brands and creating compelling content to developing digital experiences and intelligent solutions, we bring ideas to life through creativity and technology."
          />
          <div className="mt-14 sm:mt-20">
            <ServiceExplorer services={services} selectedId={selectedService} onSelect={setSelectedService} />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/services" variant="outline-light">Explore All Services</ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <AmbientCanvas variant="grid" className="opacity-45" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="( Creative capabilities )"
            title={
              <>
                Where brand craft meets
                <br />
                <span className="text-gradient-brand">working systems.</span>
              </>
            }
            copy="How our creative, marketing, and technical services connect to move your business forward."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {capabilitiesMatrix.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * 0.06}
                className="group flex flex-col justify-between rounded-sm border border-cream/12 bg-background/85 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 sm:p-9"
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
                  Explore capability <ArrowUpRight className="size-4 text-brand-orange transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhySection />
      <ProcessSection />

      <section className="relative overflow-hidden border-t border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <AmbientCanvas variant="work" />
        <div className="shell relative">
          {projects.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="( Our work )"
                title={
                  <>
                    Built with purpose.
                    <br />
                    <span className="text-gradient-brand">Made to remember.</span>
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
            <DepthStage>
              <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="eyebrow text-brand-gold">( Our work / Archive )</p>
                  <Reveal className="mt-6">
                    <h2 className="display-section text-cream">
                      Something worth seeing
                      <br />
                      <span className="text-gradient-brand">is taking shape.</span>
                    </h2>
                  </Reveal>
                  <p className="mt-6 max-w-lg text-base leading-7 text-cream/65">
                    Our next collection of creative and digital work is in progress. Stay tuned.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <ButtonLink to="/work" variant="outline-light">Visit Our Work</ButtonLink>
                    <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
                  </div>
                </div>

                <Reveal delay={0.12} className="lg:col-span-6">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      ["01", "Brand Systems", "In production"],
                      ["02", "Web Platforms", "In production"],
                      ["03", "AI Workflows", "In production"],
                      ["04", "Mobile Products", "In production"],
                    ].map(([slot, label, status]) => (
                      <div
                        key={slot}
                        className="flex aspect-[4/3] flex-col justify-between rounded-sm border border-cream/12 bg-background/80 p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-brand-orange">{slot}</span>
                          <span className="size-1.5 rounded-full bg-brand-gold/70" />
                        </div>
                        <div>
                          <p className="font-display text-lg font-semibold text-cream">{label}</p>
                          <p className="mt-1 font-mono text-[10px] text-cream/45 uppercase">{status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </DepthStage>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
