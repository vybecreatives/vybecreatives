import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/motion-primitives";
import { getProject, getRelatedProjects, projects } from "@/lib/content";

export const Route = createFileRoute("/work/$slug")({
  beforeLoad: ({ params }) => { if (!getProject(params.slug)) throw notFound(); },
  head: ({ params }) => {
    const project = getProject(params.slug);
    return { meta: [
      { title: project ? `${project.title} Concept Study — Vybe Creatives` : "Project Not Found — Vybe Creatives" },
      { name: "description", content: project?.summary ?? "Explore creative concept studies by Vybe Creatives." },
      { property: "og:title", content: project ? `${project.title} — Vybe Creatives Concept Study` : "Vybe Creatives" },
      { property: "og:description", content: project?.summary ?? "Creative thinking. Powerful execution." },
    ] };
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = getProject(slug);
  if (!project) throw notFound();
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects.length > 0 ? projects[(currentIndex + 1) % projects.length] : undefined;
  const related = getRelatedProjects(slug);
  return (
    <>
      <article>
        <header className="pb-16 pt-36 text-cream sm:pb-24 sm:pt-44">
          <div className="shell">
            <Link to="/work" className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-cream/50 uppercase hover:text-brand-gold"><ArrowLeft className="size-4" /> All explorations</Link>
            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9"><p className="eyebrow text-brand-gold">Self-initiated concept / Not client work</p><h1 className="display-page mt-6">{project.title}</h1></div>
              <div className="lg:col-span-3"><p className="text-base leading-7 text-cream/60">{project.summary}</p></div>
            </div>
          </div>
        </header>
        <div className="shell"><img src={project.image} alt={project.alt} width={project.width} height={project.height} className="max-h-[85vh] w-full object-cover" /></div>
        <section className="bg-surface-charcoal py-20 text-cream sm:py-28">
          <div className="shell">
            <div className="grid gap-6 border-b border-cream/15 pb-10 sm:grid-cols-3">
              <div><p className="eyebrow text-cream/45">Project type</p><p className="mt-3 text-sm font-semibold">Case study</p></div>
              <div><p className="eyebrow text-cream/45">Disciplines</p><p className="mt-3 text-sm font-semibold">{project.disciplines.join(" / ")}</p></div>
              <div><p className="eyebrow text-cream/45">Status</p><p className="mt-3 text-sm font-semibold">Published</p></div>
            </div>
            <div className="mt-16 grid gap-16 lg:grid-cols-12">
              <div className="lg:col-span-7"><Reveal><p className="eyebrow text-brand-gold">( Overview )</p><h2 className="mt-6 font-display text-[clamp(2rem,4.2vw,4rem)] font-semibold leading-[1.05] tracking-[-0.05em]">{project.overview}</h2></Reveal></div>
              <div className="space-y-10 lg:col-span-4 lg:col-start-9">
                {[
                  ["The challenge", project.challenge],
                  ["Our approach", project.approach],
                  ...(project.result ? [["The outcome", project.result]] : []),
                ].map(([title, text]) => (
                  <Reveal key={title}><h3 className="font-display text-2xl font-semibold tracking-[-0.04em]">{title}</h3><p className="mt-4 text-sm leading-7 text-cream/65">{text}</p></Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
      <section className="bg-background py-20 text-cream sm:py-28">
        <div className="shell">
          <div className="flex items-end justify-between gap-6"><div><p className="eyebrow text-brand-gold">( Keep exploring )</p><h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">More work</h2></div></div>
          <div className="mt-12 grid gap-10 md:grid-cols-2">{related.map((item) => <ProjectCard key={item.slug} project={item} imageClassName="aspect-[4/3]" />)}</div>
          {nextProject ? (
            <Link to="/work/$slug" params={{ slug: nextProject.slug }} className="group mt-20 flex items-center justify-between gap-5 border-y border-cream/15 py-7">
              <span className="eyebrow text-cream/40">Next project</span><span className="flex items-center gap-4 font-display text-3xl font-semibold tracking-[-0.04em] group-hover:text-brand-gold sm:text-5xl">{nextProject.title}<ArrowRight className="size-7 text-brand-orange transition-transform group-hover:translate-x-2" /></span>
            </Link>
          ) : null}
        </div>
      </section>
      <CtaSection />
    </>
  );
}

function ProjectNotFound() {
  const { slug } = Route.useParams();
  return <div className="shell flex min-h-[70vh] flex-col items-start justify-center py-32"><p className="eyebrow text-brand-orange">Concept not found / {slug}</p><h1 className="display-page mt-6 text-cream">This study<br />isn’t here.</h1><Link to="/work" className="mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-brand-gold uppercase">Explore all work <ArrowUpRight className="size-4" /></Link></div>;
}
