import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, className, imageClassName }: { project: Project; className?: string; imageClassName?: string }) {
  return (
    <motion.article layout className={cn("group min-w-0", className)}>
      <Link to="/work/$slug" params={{ slug: project.slug }} className="block" aria-label={`View ${project.title} concept project`}>
        <div className={cn("relative aspect-[4/5] overflow-hidden bg-secondary", imageClassName)}>
          <motion.img
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
          <div className="absolute right-5 top-5 flex size-12 translate-y-3 items-center justify-center rounded-full bg-brand-orange text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </div>
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-cream uppercase backdrop-blur-md">Concept study</span>
        </div>
        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-t border-current/15 pt-4">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{project.title}</h3>
            <p className="mt-2 max-w-lg text-sm leading-6 opacity-55">{project.summary}</p>
          </div>
          <p className="shrink-0 pt-1 text-[10px] font-semibold tracking-[0.12em] uppercase opacity-55">{project.categories[0]}</p>
        </div>
      </Link>
    </motion.article>
  );
}
