import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { CtaSection } from "@/components/cta-section";
import { PageHero, Reveal, SectionHeading } from "@/components/motion-primitives";
import { aiSpectrum, services } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  validateSearch: z.object({ service: z.string().default("branding-identity").catch("branding-identity") }),
  head: () =>
    buildPageHead({
      title: "Creative, Web, AI & App Development Services | Vybe Creatives",
      description:
        "Branding, website design & development, UI/UX product design, AI agents & automation, mobile apps, and digital strategy in BTM Layout, Bengaluru.",
      path: "/services",
      ogTitle: "Services — Vybe Creatives Bengaluru",
      ogDescription:
        "Explore how Vybe Creatives combines branding, websites, UI/UX, AI agents, and mobile app development.",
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
        eyebrow="Services / Bengaluru Creative Technology Studio"
        title={
          <>
            Creative thinking.
            <br />
            <span className="text-gradient-brand">Intelligent execution.</span>
          </>
        }
        copy="Six focused disciplines designed to take an idea from brand foundation to websites, digital products, AI workflows, and mobile apps."
      />

      <section className="border-b border-cream/10 bg-surface-charcoal py-8 text-cream">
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

      <section className="bg-background py-16 text-cream sm:py-24">
        <div className="shell space-y-20 sm:space-y-28">
          {services.map((service) => {
            const related = services.filter((candidate) => service.relatedIds.includes(candidate.id));
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 border-b border-cream/12 pb-20 last:border-b-0 last:pb-0"
              >
                <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-brand-orange">{service.number}</span>
                      <span className="eyebrow text-cream/45">{service.shortTitle}</span>
                    </div>
                    <Reveal className="mt-4">
                      <h2 className="font-display text-[clamp(2rem,4.2vw,4rem)] font-bold leading-[0.98] tracking-[-0.05em] text-cream">
                        {service.title}
                      </h2>
                    </Reveal>
                    <p className="mt-4 font-display text-xl font-medium text-brand-gold">{service.tagline}</p>
                    <p className="mt-5 max-w-2xl text-base leading-7 text-cream/70">{service.description}</p>

                    <div className="mt-8 grid gap-6 border-y border-cream/12 py-6 sm:grid-cols-2">
                      <div>
                        <p className="eyebrow text-cream/45">Problem solved</p>
                        <p className="mt-2 text-sm leading-6 text-cream/65">{service.problemSolved}</p>
                      </div>
                      <div>
                        <p className="eyebrow text-cream/45">Best suited for</p>
                        <p className="mt-2 text-sm leading-6 text-cream/65">{service.suitableFor}</p>
                      </div>
                      <div>
                        <p className="eyebrow text-cream/45">What to expect</p>
                        <p className="mt-2 text-sm leading-6 text-cream/65">{service.expectation}</p>
                      </div>
                      <div>
                        <p className="eyebrow text-cream/45">Why it matters</p>
                        <p className="mt-2 text-sm leading-6 text-cream/65">{service.whyItMatters}</p>
                      </div>
                    </div>

                    <div className="mt-8">
                      <p className="eyebrow text-cream/45">Key deliverables</p>
                      <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {service.items.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-sm text-cream/75">
                            <span className="size-1.5 shrink-0 rounded-full bg-brand-orange" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-6">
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

                  <div className="lg:col-span-5">
                    <div className="overflow-hidden rounded-sm border border-cream/12 bg-surface-charcoal">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={service.imageWidth}
                        height={service.imageHeight}
                        loading="lazy"
                        className="aspect-[4/4.3] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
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
