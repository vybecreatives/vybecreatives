import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { BrandIcon } from "@/components/brand";
import { ButtonLink } from "@/components/motion-primitives";
import { studioVisuals } from "@/lib/content";

const lineVariants = {
  hidden: { y: "110%" },
  visible: (index: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [-8, 16]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  return (
    <section
      ref={section}
      className="relative isolate flex min-h-[100svh] overflow-hidden border-b border-cream/10 bg-background pb-8 pt-28 text-cream sm:pt-32"
    >
      <div className="surface-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="brand-glow pointer-events-none absolute -right-32 top-[12%] size-[48rem] opacity-65" />
      <div className="brand-glow pointer-events-none absolute -left-48 bottom-[5%] size-[32rem] opacity-30" />

      <motion.div
        {...(reduceMotion ? {} : { style: { y: visualY } })}
        className="pointer-events-none absolute right-[-8%] top-[14%] z-0 hidden w-[min(46vw,42rem)] overflow-hidden rounded-sm border border-cream/10 opacity-35 lg:block"
      >
        <img
          src={studioVisuals.heroShowcase.src}
          alt=""
          aria-hidden="true"
          width={studioVisuals.heroShowcase.width}
          height={studioVisuals.heroShowcase.height}
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </motion.div>

      <motion.div
        {...(reduceMotion ? {} : { style: { rotate: iconRotate } })}
        className="pointer-events-none absolute -right-[22%] top-[24%] z-0 w-[min(78vw,46rem)] opacity-15 lg:hidden"
      >
        <BrandIcon eager className="h-auto w-full" />
      </motion.div>

      <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,var(--background)_0%,oklch(0.125_0.006_55_/_82%)_55%,oklch(0.125_0.006_55_/_35%)_100%)]" />

      <div className="shell relative z-10 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <motion.span
            initial={reduceMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.45, type: "spring", stiffness: 180 }}
            className="size-2 rounded-full bg-brand-orange"
          />
          <motion.p
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="eyebrow text-cream/65"
          >
            Creative technology studio <span className="mx-2 text-brand-orange">/</span> BTM Layout, Bengaluru
          </motion.p>
        </div>

        <motion.div {...(reduceMotion ? {} : { style: { y: copyY } })} className="my-auto py-12 sm:py-16">
          <h1 className="display-hero max-w-[14ch]">
            {["Good ideas", "deserve a", "different VYBE."].map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  custom={index}
                  variants={lineVariants}
                  initial={reduceMotion ? false : "hidden"}
                  animate="visible"
                  className={index === 2 ? "block text-gradient-brand" : "block text-cream"}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.65 }}
              className="max-w-lg text-base leading-7 text-cream/70 lg:col-span-6"
            >
              Vybe Creatives brings together brand identity, bespoke websites, UI/UX product design, intelligent AI agents, and mobile engineering to help ambitious businesses build what comes next.
            </motion.p>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.65 }}
              className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end"
            >
              <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
              <ButtonLink to="/services" variant="outline-light">Explore What We Do</ButtonLink>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="flex items-end justify-between gap-5 border-t border-cream/15 pt-5"
        >
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold tracking-[0.14em] text-cream/50 uppercase sm:gap-x-8">
            <span>Brand Identity</span>
            <span>Web & UI/UX</span>
            <span>AI & Automation</span>
            <span>Mobile Apps</span>
          </div>
          <a
            href="#introduction"
            aria-label="Scroll to introduction"
            className="group flex shrink-0 items-center gap-3 text-[10px] font-semibold tracking-[0.14em] text-cream/55 uppercase transition-colors hover:text-brand-gold"
          >
            <span className="hidden sm:inline">Scroll to explore</span>
            <ArrowDown className="size-4 text-brand-orange transition-transform group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
