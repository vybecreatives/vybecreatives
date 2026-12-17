import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { cn } from "@/lib/utils";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 36, clipPath: "inset(0 0 14% 0)" }}
      {...(reduceMotion ? {} : { whileInView: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" } })}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function DepthStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [0.975, 1, 1, 0.985]);
  const rotateX = useTransform(scrollYProgress, [0, 0.25], [3, 0]);

  return (
    <div ref={ref} className="[perspective:1200px]">
      <motion.div
        {...(reduceMotion ? {} : { style: { scale, rotateX, transformStyle: "preserve-3d" } })}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:gap-6", className)}>
      <div className="lg:col-span-3">
        <p className="eyebrow text-brand-gold">{eyebrow}</p>
      </div>
      <div className="lg:col-span-9">
        <Reveal>
          <h2 className="display-section max-w-5xl text-cream">{title}</h2>
        </Reveal>
        {copy ? <p className="mt-8 max-w-xl text-base leading-7 text-cream/65 sm:text-lg">{copy}</p> : null}
      </div>
    </div>
  );
}

type ButtonLinkProps = {
  to: "/" | "/contact" | "/work" | "/services" | "/about" | "/process";
  children: ReactNode;
  variant?: "orange" | "light" | "dark" | "outline-light" | "outline-dark";
  className?: string;
  search?: Record<string, string>;
};

export function ButtonLink({ to, children, variant = "orange", className, search }: ButtonLinkProps) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: pathname === to ? "smooth" : "auto" });
    }
  };
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={cn("inline-flex", className)}
    >
      <Link
        to={to}
        {...(search ? { search } : {})}
        onClick={handleClick}
        className={cn(
          "group inline-flex min-h-13 items-center justify-center gap-5 rounded-full px-6 py-3 text-xs font-bold tracking-[0.13em] uppercase transition-all duration-300 sm:px-7",
          variant === "orange" &&
            "bg-brand-orange text-ink shadow-[0_12px_30px_-10px_rgba(255,106,0,0.65)] hover:bg-brand-gold hover:shadow-[0_16px_36px_-10px_rgba(255,150,64,0.75)]",
          variant === "light" && "bg-cream text-ink hover:bg-brand-gold",
          variant === "dark" && "bg-ink text-cream hover:bg-brand-burnt",
          variant === "outline-light" &&
            "border border-cream/25 text-cream hover:border-brand-orange hover:bg-brand-orange hover:text-ink",
          variant === "outline-dark" && "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream",
        )}
      >
        {children}
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
  ambient = "grid",
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  ambient?: "about" | "services" | "process" | "work" | "contact" | "grid";
}) {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-b border-cream/10 bg-background pb-20 pt-36 sm:pb-28 sm:pt-44">
      <AmbientCanvas variant={ambient} />
      <div className="shell relative">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow text-brand-gold"
        >
          {eyebrow}
        </motion.p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="display-page max-w-6xl text-cream lg:col-span-9"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-md text-base leading-7 text-cream/65 lg:col-span-3"
          >
            {copy}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
