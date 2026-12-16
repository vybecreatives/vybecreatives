import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { z } from "zod";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/motion-primitives";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, projects } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  validateSearch: z.object({ category: z.string().default("All").catch("All") }),
  head: () => ({ meta: [
    { title: "Our Work — Vybe Creatives" },
    { name: "description", content: "Explore original Vybe Creatives concept studies across branding, identity, campaigns, web design, graphics, and motion." },
    { property: "og:title", content: "Selected Creative Explorations — Vybe Creatives" },
    { property: "og:description", content: "Made with purpose. Built to be remembered." },
  ] }),
  component: WorkPage,
});

function WorkPage() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = projectCategories.includes(category as (typeof projectCategories)[number]) ? category : "All";
  const visibleProjects = activeCategory === "All" ? projects : projects.filter((project) => project.categories.includes(activeCategory));
  return (
    <>
      <PageHero eyebrow="Our work / Independent explorations" title={<>Made with purpose.<br /><span className="text-gradient-brand">Built to be remembered.</span></>} copy="A collection of original concept studies, created to explore what thoughtful brand thinking can become. These are self-initiated studies, not client projects." />
      <section className="bg-background py-20 text-cream sm:py-28">
        <div className="shell">
          <div className="flex flex-wrap gap-2 border-b border-cream/15 pb-8" role="group" aria-label="Filter projects by category">
            {projectCategories.map((item) => (
              <button key={item} type="button" aria-pressed={activeCategory === item} onClick={() => navigate({ to: ".", search: { category: item }, replace: true })} className={cn("rounded-full border px-4 py-2.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all", activeCategory === item ? "border-brand-orange bg-brand-orange text-ink" : "border-cream/15 text-cream/55 hover:border-cream/40 hover:text-cream")}>{item}</button>
            ))}
          </div>
          <p className="mt-6 font-mono text-[11px] text-cream/40" aria-live="polite">Showing {visibleProjects.length} concept {visibleProjects.length === 1 ? "study" : "studies"} / {activeCategory}</p>
          <motion.div layout className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.div key={project.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4 }}>
                  <ProjectCard project={project} imageClassName={index % 3 === 0 ? "aspect-[4/4.4]" : "aspect-[4/5]"} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
