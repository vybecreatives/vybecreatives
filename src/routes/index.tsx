import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { BrandVertical } from "@/components/brand";
import { ButtonLink, Reveal, SectionHeading } from "@/components/motion-primitives";
import { ServiceExplorer } from "@/components/service-explorer";
import { ProjectCard } from "@/components/project-card";
import { WhySection } from "@/components/why-section";
import { ProcessSection } from "@/components/process-section";
import { CtaSection } from "@/components/cta-section";
import { projects, services } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vybe Creatives — We Create What Makes You Stand Out" },
      { name: "description", content: "An independent creative studio for branding, graphic design, social media, content, motion, websites, and campaigns." },
      { property: "og:title", content: "Vybe Creatives — We Create What Makes You Stand Out" },
      { property: "og:description", content: "Ideas into identity. Creativity into impact." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [selectedService, setSelectedService] = useState(services[0]?.id ?? "");
  return (
    <>
      <Hero />
      <section id="introduction" className="bg-cream py-24 text-ink sm:py-36">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow text-ink/45">( The Vybe perspective )</p>
              <Reveal className="mt-10">
                <h2 className="display-section">We don’t follow<br />the vision.<br /><span className="text-brand-burnt">We help create it.</span></h2>
              </Reveal>
            </div>
            <div className="flex flex-col justify-between gap-12 lg:col-span-3 lg:col-start-10">
              <BrandVertical className="w-36 self-start lg:self-end" />
              <div>
                <p className="text-lg leading-8 text-ink/65">We create ideas that turn brands into experiences. Not just visuals. Not just content. Creative work with meaning, direction, and presence.</p>
                <p className="mt-6 font-display text-sm font-bold tracking-[0.12em] uppercase">Think different. Create fearlessly.<br />Design with purpose. Make an impact.</p>
                <ButtonLink to="/about" variant="outline-dark" className="mt-8">Meet Vybe</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-cream pb-24 text-ink sm:pb-36">
        <div className="shell">
          <SectionHeading eyebrow="( What we do )" title={<>Creative thinking.<br />Powerful execution.</>} copy="We don’t just create designs. We build ideas, shape identities, and craft experiences that bring brands to life." />
          <div className="mt-16 sm:mt-24"><ServiceExplorer services={services} selectedId={selectedService} onSelect={setSelectedService} light /></div>
          <ButtonLink to="/services" variant="dark" className="mt-10">Explore every capability</ButtonLink>
        </div>
      </section>
      <section className="bg-background py-24 text-cream sm:py-36">
        <div className="shell">
          <SectionHeading eyebrow="( Selected explorations )" title={<>Made with purpose.<br />Built to be remembered.</>} copy="Original, self-initiated concept studies exploring identity, campaigns, digital, and motion. No invented client work." light />
          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-24">
            {projects.slice(0, 4).map((project, index) => (
              <ProjectCard key={project.slug} project={project} className={index % 2 === 1 ? "md:mt-24" : ""} imageClassName={index === 0 || index === 3 ? "aspect-[4/4.6]" : "aspect-[4/5]"} />
            ))}
          </div>
          <div className="mt-16 flex justify-center"><ButtonLink to="/work" variant="outline-light">View all explorations</ButtonLink></div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden bg-brand-orange py-24 text-ink sm:py-36">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <p className="eyebrow text-ink/50">( Our reason )</p>
            <Reveal className="mt-8"><h2 className="display-section">Creativity is<br />our language.<br />Impact is our goal.</h2></Reveal>
          </div>
          <div className="lg:col-span-3">
            <p className="text-base leading-7 text-ink/65">We believe creativity should move people and move brands forward. Every choice starts with your identity, your ambition, and your audience.</p>
            <a href="#why-vybe" className="mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase">Why Vybe <ArrowDownRight className="size-4" /></a>
          </div>
        </div>
      </section>
      <div id="why-vybe"><WhySection /></div>
      <ProcessSection light />
      <CtaSection />
    </>
  );
}
