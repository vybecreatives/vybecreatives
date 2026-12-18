import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { AnimatedServiceIcon } from "@/components/animated-service-icon";
import { CtaSection } from "@/components/cta-section";
import { DepthStage, PageHero, Reveal, SectionHeading } from "@/components/motion-primitives";
import { ServiceVisual } from "@/components/service-visual";
import { aiSpectrum, services } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  validateSearch: z.object({ service: z.string().default("branding-identity").catch("branding-identity") }),
  head: () =>
    buildPageHead({
      title: "Creative, Marketing, Content, Web, AI & App Services | Vybe Creatives",
      description:
        "Branding & visual identity, digital marketing & growth, content creation & production, website development, AI agents & automation, mobile apps, and UI/UX.",
      path: "/services",
      ogTitle: "Services — Vybe Creatives",
      ogDescription:
        "Explore how Vybe Creatives unites branding, digital marketing, content, websites, AI agents, and mobile apps.",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  const { service: selectedId } = Route.useSearch();
  const navigate = Route.useNavigate();

  const breadcrumb = JSON.stringify(
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <PageHero
        ambient="services"
        eyebrow="Services / What we bring to the table"
        title={
          <>
            Everything your brand
            <br />
            <span className="text-gradient-brand">needs to move forward.</span>
          </>
        }
        copy="From brand identity and digital marketing to content production, websites, AI-powered solutions, and mobile applications, we combine creativity and technology to bring your ideas to life."
      />

      <section className="border-b border-cream/10 bg-surface-charcoal py-7 text-cream">
        <div className="shell flex flex-wrap gap-2" role="navigation" aria-label="Jump to service">
          {services.map((item) => {
            const active = selectedId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => navigate({ to: ".", search: { service: item.id }, replace: true })}
                className={cn(
                  "rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors",
                  active
                    ? "border-brand-orange bg-brand-orange text-ink"
                    : "border-cream/15 text-cream/65 hover:border-brand-orange/60 hover:text-cream",
                )}
              >
                {item.number} · {item.shortTitle}
              </a>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-16 text-cream sm:py-24">
        <AmbientCanvas variant="services" className="opacity-60" />
        <div className="shell relative space-y-20 sm:space-y-28">
          {services.map((service, index) => {
            const related = services.filter((candidate) => service.relatedIds.includes(candidate.id));
            const reverse = index % 2 === 1;
            return (
              <DepthStage key={service.id}>
                <article
                  id={service.id}
                  className="group scroll-mt-28 border-b border-cream/12 pb-20 last:border-b-0 last:pb-0"
                >
                  <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className={cn("min-w-0 lg:col-span-7", reverse && "lg:order-2")}>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-brand-orange">{service.number}</span>
                        <AnimatedServiceIcon icon={service.icon} active />
                        <span className="eyebrow text-cream/45">{service.shortTitle}</span>
                      </div>
                      <Reveal className="mt-4">
                        <h2 className="font-display text-[clamp(1.75rem,3.1vw,2.9rem)] font-bold leading-[1.02] tracking-[-0.045em] text-cream">
                          {service.title}
                        </h2>
                      </Reveal>
                      <p className="mt-4 font-display text-xl font-medium text-brand-gold">{service.tagline}</p>
                      <p className="mt-4 max-w-2xl text-base leading-7 text-cream/70">{service.description}</p>

                      <div className="mt-7 grid gap-5 border-y border-cream/12 py-5 sm:grid-cols-2">
                        <div>
                          <p className="eyebrow text-cream/45">Problem solved</p>
                          <p className="mt-2 text-sm leading-6 text-cream/65">{service.problemSolved}</p>
                        </div>
                        <div>
                          <p className="eyebrow text-cream/45">Best suited for</p>
                          <p className="mt-2 text-sm leading-6 text-cream/65">{service.suitableFor}</p>
                        </div>
                      </div>

                      <div className="mt-7">
                        <p className="eyebrow text-cream/45">Deliverables</p>
                        <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {service.items.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-sm text-cream/75">
                              <span className="size-1.5 shrink-0 rounded-full bg-brand-orange" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-9 flex flex-wrap items-center gap-6">
                        <Link
                          to="/contact"
                          search={{ service: service.title }}
                          className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand-orange px-6 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-brand-gold"
                        >
                          Discuss your project <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                        {related.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-3 text-xs text-cream/55">
                            <span className="uppercase tracking-[0.1em]">Pairs with:</span>
                            {related.map((rel) => (
                              <a key={rel.id} href={`#${rel.id}`} className="underline decoration-cream/25 underline-offset-4 hover:text-brand-gold">
                                {rel.shortTitle}
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className={cn("min-w-0 lg:col-span-5", reverse && "lg:order-1")}>
                      <ServiceVisual serviceId={service.id} />
                    </div>
                  </div>
                </article>
              </DepthStage>
            );
          })}
        </div>
      </section>

      <section className="border-t border-cream/10 bg-surface-charcoal py-24 text-cream sm:py-32">
        <div className="shell">
          <SectionHeading
            eyebrow="( AI clarity )"
            title={
              <>
                Chatbot vs. Assistant vs.
                <br />
                <span className="text-gradient-brand">Agent vs. Workflow.</span>
              </>
            }
            copy="We scope AI around what your business actually needs—never overpromising autonomous behaviour where a structured workflow is more reliable."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiSpectrum.map((item, index) => (
              <Reveal key={item.type} delay={index * 0.06} className="rounded-sm border border-cream/12 bg-background p-6">
                <span className="font-mono text-xs text-brand-orange">0{index + 1}</span>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.04em] text-cream">{item.type}</h3>
                <p className="mt-1 font-mono text-[11px] text-brand-gold uppercase">{item.role}</p>
                <p className="mt-4 text-sm leading-6 text-cream/60">{item.summary}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
