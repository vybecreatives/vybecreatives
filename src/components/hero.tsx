import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { AmbientCanvas } from "@/components/ambient-canvas";
import { ButtonLink } from "@/components/motion-primitives";
import { VybeBrandSculpture } from "@/components/vybe-brand-sculpture";

const lineVariants = {
  hidden: { y: "110%" },
  visible: (index: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.08 + index * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 96]);

  return (
    <section
      ref={section}
      className="relative isolate flex min-h-[100svh] overflow-hidden border-b border-cream/10 bg-background pb-8 pt-28 text-cream sm:pt-32"
    >
      <AmbientCanvas variant="hero" />

      <div className="shell relative z-10 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <motion.span
            initial={reduceMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 180 }}
            className="size-2 rounded-full bg-brand-orange"
          />
          <motion.p
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="eyebrow text-cream/65"
          >
            Creative technology studio <span className="mx-2 text-brand-orange">/</span> Built to stand apart
          </motion.p>
        </div>

        <div className="my-auto grid items-center gap-12 py-10 lg:grid-cols-12 lg:py-12">
          <motion.div {...(reduceMotion ? {} : { style: { y: copyY } })} className="lg:col-span-7 xl:col-span-8">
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

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.65 }}
              className="mt-8 max-w-lg text-base leading-7 text-cream/70"
            >
              We combine brand identity, digital experiences, intelligent AI solutions, and mobile technology to help ambitious businesses build what comes next.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.65 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <ButtonLink to="/contact" variant="orange">Let’s Talk</ButtonLink>
              <ButtonLink to="/services" variant="outline-light">Explore What We Do</ButtonLink>
            </motion.div>
          </motion.div>

          <motion.div
            {...(reduceMotion ? {} : { style: { y: sculptureY } })}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block xl:col-span-4"
          >
            <VybeBrandSculpture size="lg" />
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex items-end justify-between gap-5 border-t border-cream/15 pt-5"
        >
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold tracking-[0.14em] text-cream/50 uppercase sm:gap-x-8">
            <span>Branding</span>
            <span>Websites</span>
            <span>AI & Automation</span>
            <span>Mobile Apps</span>
            <span>UI/UX</span>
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
