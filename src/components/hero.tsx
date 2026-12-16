import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { BrandIcon } from "@/components/brand";
import { ButtonLink } from "@/components/motion-primitives";

const lineVariants = {
  hidden: { y: "110%" },
  visible: (index: number) => ({ y: "0%", transition: { duration: 0.95, delay: 0.12 + index * 0.11, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const iconY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [-12, 22]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={section} className="relative isolate flex min-h-[100svh] overflow-hidden border-b border-cream/10 pb-8 pt-28 text-cream sm:pt-32">
      <div className="brand-glow pointer-events-none absolute -right-40 top-[15%] size-[55rem] opacity-45" />
      <motion.div style={{ y: iconY, rotate: iconRotate }} className="pointer-events-none absolute -right-[24%] top-[22%] z-0 w-[min(85vw,65rem)] opacity-25 sm:-right-[12%] sm:top-[16%] sm:opacity-35">
        <BrandIcon eager className="h-auto w-full" />
      </motion.div>
      <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,var(--background)_0%,transparent_75%)]" />
      <div className="shell relative z-10 flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.65, type: "spring", stiffness: 180 }} className="size-2 rounded-full bg-brand-orange" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="eyebrow text-cream/55">Independent creative studio <span className="mx-2 text-brand-orange">/</span> Ideas into impact</motion.p>
        </div>
        <motion.div style={{ y: copyY }} className="my-auto py-14 sm:py-16">
          <h1 className="display-hero max-w-[14ch]">
            {["We create", "what makes", "you stand out."].map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span custom={index} variants={lineVariants} initial="hidden" animate="visible" className={index === 2 ? "block text-gradient-brand" : "block"}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.7 }} className="max-w-md text-base leading-7 text-cream/60 lg:col-span-5 lg:col-start-1">
              We build bold brands, powerful visuals, and digital experiences that make businesses impossible to ignore.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.78, duration: 0.7 }} className="flex flex-wrap gap-3 lg:col-span-6 lg:col-start-7 lg:justify-end">
              <ButtonLink to="/work" variant="orange">Explore our work</ButtonLink>
              <ButtonLink to="/contact" variant="outline-light">Start a project</ButtonLink>
            </motion.div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }} className="flex items-end justify-between gap-5 border-t border-cream/15 pt-5">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[9px] font-semibold tracking-[0.14em] text-cream/40 uppercase sm:gap-x-8 sm:text-[10px]">
            <span>Strategy</span><span>Identity</span><span>Digital</span><span>Motion</span>
          </div>
          <a href="#introduction" aria-label="Scroll to introduction" className="group flex shrink-0 items-center gap-3 text-[10px] font-semibold tracking-[0.14em] text-cream/45 uppercase">
            <span className="hidden sm:inline">Scroll to discover</span><ArrowDown className="size-4 text-brand-orange transition-transform group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
