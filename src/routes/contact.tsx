import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { z } from "zod";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/motion-primitives";
import { services } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageHead, STUDIO_INFO } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.string().default("").catch("") }),
  head: () =>
    buildPageHead({
      title: "Contact Vybe Creatives | BTM Layout, Bangalore",
      description:
        "Start a conversation with Vybe Creatives in BTM Layout, Bengaluru about brand identity, website development, AI agents, mobile apps, or UI/UX.",
      path: "/contact",
      ogTitle: "Let’s Make Something Meaningful — Vybe Creatives",
      ogDescription:
        "Tell Vybe Creatives what you’re building. Located in BTM Layout, Bengaluru.",
    }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  const initialService = services.some((item) => item.title === service) ? service : "";

  const breadcrumb = JSON.stringify(
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <PageHero
        ambient="contact"
        eyebrow="Let’s talk"
        title={
          <>
            Let’s talk about
            <br />
            <span className="text-gradient-brand">what you’re building.</span>
          </>
        }
        copy="Whether you’re building a brand, planning a marketing campaign, creating content, developing a website or mobile app, or exploring AI automation, tell us what you have in mind. Let’s find the right way to bring it to life."
      />

      <section className="relative overflow-hidden bg-background py-20 text-cream sm:py-28">
        <AmbientCanvas variant="contact" />
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-4">
            <p className="eyebrow text-brand-gold">( Start a conversation )</p>
            <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-cream sm:text-4xl">
              Bring the brief.
              <br />
              Or just the idea.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-cream/60">
              Share what you know today—even a rough outline is enough to begin.
            </p>

            <div className="mt-10 space-y-6 border-t border-cream/15 pt-7">
              <div>
                <div className="flex items-center gap-2 text-brand-orange">
                  <Mail className="size-4" aria-hidden="true" />
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-cream/45 uppercase">Prefer email? Write to us</p>
                </div>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="group mt-2 inline-flex items-center gap-2 break-all text-sm font-medium text-cream/80 transition-colors hover:text-brand-gold"
                >
                  {STUDIO_INFO.email}
                  <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>

              <div>
                <div className="flex items-center gap-2 text-brand-orange">
                  <MapPin className="size-4" aria-hidden="true" />
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-cream/45 uppercase">Studio location</p>
                </div>
                <p className="mt-2 text-sm text-cream/70">{STUDIO_INFO.locationLabel}</p>
              </div>
            </div>
          </div>

          <div className="relative min-w-0 rounded-sm border border-cream/12 bg-surface-charcoal/90 p-5 sm:p-10 lg:col-span-8">
            <EnquiryForm initialService={initialService} />
          </div>
        </div>
      </section>
    </>
  );
}
