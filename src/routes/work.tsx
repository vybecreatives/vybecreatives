import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { z } from "zod";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { CtaSection } from "@/components/cta-section";
import { ButtonLink, PageHero, Reveal } from "@/components/motion-primitives";
import { ProjectCard } from "@/components/project-card";
import { VybeBrandSculpture } from "@/components/vybe-brand-sculpture";
import { projectCategories, projects } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  validateSearch: z.object({ category: z.string().default("All").catch("All") }),
  head: () =>
    buildPageHead({
      title: "Our Work | Vybe Creatives — Creative Digital Studio",
      description:
        "Vybe Creatives portfolio archive. Our next collection of creative and digital work is in progress.",
      path: "/work",
      ogTitle: "Our Work — Vybe Creatives",
      ogDescription: "Something worth seeing is taking shape. Our next collection of creative and digital work is in progress.",
    }),
  component: WorkPage,
});

function WorkPage() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = projectCategories.includes(category as (typeof projectCategories)[number]) ? category : "All";
  const visibleProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.categories.includes(activeCategory));

  const breadcrumb = JSON.stringify(
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/work" },
    ]),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <PageHero
        eyebrow="Our work / Archive"
        title={
          <>
            Something worth seeing
            <br />
            <span className="text-gradient-brand">is taking shape.</span>
          </>
        }
        copy="Our next collection of creative and digital work is in progress. Stay tuned."
      />

      <section className="relative overflow-hidden bg-surface-charcoal py-20 text-cream sm:py-28">
        <AmbientCanvas variant="work" />
        <div className="shell relative">
          {projects.length > 0 ? (
            <>
              <div
                className="flex flex-wrap gap-2 border-b border-cream/15 pb-8"
                role="group"
                aria-label="Filter projects by category"
              >
                {projectCategories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={activeCategory === item}
                    onClick={() => navigate({ to: ".", search: { category: item }, replace: true })}
                    className={cn(
                      "rounded-full border px-4 py-2.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all",
                      activeCategory === item
                        ? "border-brand-orange bg-brand-orange text-ink"
                        : "border-cream/15 text-cream/60 hover:border-cream/40 hover:text-cream",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <p className="mt-6 font-mono text-[11px] text-cream/45" aria-live="polite">
                Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} / {activeCategory}
              </p>
              <motion.div layout className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {visibleProjects.map((project, index) => (
                    <motion.div
                      key={project.slug}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.4 }}
                    >
                      <ProjectCard project={project} imageClassName={index % 3 === 0 ? "aspect-[4/4.4]" : "aspect-[4/5]"} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          ) : (
            <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="eyebrow text-brand-gold">( Publishing soon )</p>
                <Reveal className="mt-6">
                  <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-cream">
                    Real work only.
                    <br />
                    No fabricated case studies.
                  </h2>
                </Reveal>
                <p className="mt-6 max-w-lg text-base leading-7 text-cream/65">
                  As our brand, website, AI, and mobile engagements go live, each verified project will be documented here.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {[
                    ["01", "Branding", "Identity systems & guidelines"],
                    ["02", "Web & UI/UX", "Digital platforms & products"],
                    ["03", "AI & Mobile", "Agents, workflows & apps"],
                  ].map(([num, title, desc]) => (
                    <div key={num} className="rounded-sm border border-cream/12 bg-background/85 p-5">
                      <span className="font-mono text-xs text-brand-orange">{num}</span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-cream">{title}</h3>
                      <p className="mt-1.5 text-xs leading-5 text-cream/55">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
                  <ButtonLink to="/services" variant="outline-light">Explore Services</ButtonLink>
                </div>
              </div>

              <Reveal delay={0.12} className="lg:col-span-6">
                <VybeBrandSculpture size="lg" />
              </Reveal>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
