import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/motion-primitives";
import { ServiceExplorer } from "@/components/service-explorer";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  validateSearch: z.object({ service: z.string().default("branding-identity").catch("branding-identity") }),
  head: () => ({ meta: [
    { title: "Services — Vybe Creatives" },
    { name: "description", content: "Explore branding, design, social media, digital marketing, content, motion, websites, and creative campaigns." },
    { property: "og:title", content: "Creative Services — Vybe Creatives" },
    { property: "og:description", content: "Creative thinking. Powerful execution." },
  ] }),
  component: ServicesPage,
});

function ServicesPage() {
  const { service } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHero eyebrow="Services / What we create" title={<>Creative thinking.<br /><span className="text-gradient-brand">Powerful execution.</span></>} copy="From a single identity to an integrated campaign, every capability works together to give your brand one clear, compelling voice." />
      <section className="bg-cream py-24 text-ink sm:py-32">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <p className="eyebrow text-ink/45 lg:col-span-3">( Explore capabilities )</p>
            <p className="max-w-xl text-base leading-7 text-ink/60 lg:col-span-7">Open any discipline to explore what’s included. Not sure where your project fits? Start a conversation and we’ll find the right direction together.</p>
          </div>
          <ServiceExplorer services={services} selectedId={service} onSelect={(serviceId) => navigate({ to: ".", search: { service: serviceId }, replace: true })} light />
        </div>
      </section>
      <section className="bg-background py-24 text-cream sm:py-32">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <p className="eyebrow text-brand-gold lg:col-span-3">( Built to connect )</p>
          <div className="lg:col-span-9">
            <h2 className="font-display text-[clamp(2.5rem,5.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">One brand. One direction.<br />Every touchpoint.</h2>
            <p className="mt-8 max-w-xl text-base leading-7 text-cream/55">Identity, content, campaigns, and digital should never feel disconnected. We build systems that keep every expression coherent while giving each format room to perform.</p>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
