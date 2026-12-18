import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Process", to: "/process" },
  { label: "Our Work", to: "/work" },
] as const;

function scrollPageToTop(behavior: ScrollBehavior = "smooth") {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior });
  }
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  const handleNavClick = (targetPath: string) => {
    setOpen(false);
    if (pathname === targetPath) {
      scrollPageToTop("smooth");
    } else {
      scrollPageToTop("auto");
    }
  };

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "border-b border-cream/10 bg-background/90 backdrop-blur-xl" : "bg-transparent")}>
        <div className="shell flex h-20 items-center justify-between gap-6 sm:h-24">
          <Link
            to="/"
            aria-label="Vybe Creatives home"
            onClick={() => handleNavClick("/")}
            className="relative z-50 shrink-0"
          >
            <BrandLogo className="w-32 sm:w-40" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => handleNavClick(item.to)}
                  aria-current={active ? "page" : undefined}
                  className="group relative py-3 text-[11px] font-semibold tracking-[0.1em] text-cream/65 uppercase transition-colors hover:text-cream"
                  activeProps={{ className: "text-cream" }}
                >
                  {item.label}
                  <span className={cn("absolute bottom-1 left-0 h-px bg-brand-orange transition-all duration-300", active ? "w-full" : "w-0 group-hover:w-full")} />
                </Link>
              );
            })}
          </nav>
          <Link
            to="/contact"
            onClick={() => handleNavClick("/contact")}
            className="group hidden min-h-11 items-center gap-3 rounded-full bg-brand-orange px-5 text-[11px] font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-brand-gold lg:inline-flex"
          >
            Let’s Talk <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-50 flex size-11 items-center justify-center rounded-full border border-cream/20 text-cream lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-background px-5 pb-10 pt-32 lg:hidden"
          >
            <div className="brand-glow pointer-events-none absolute bottom-0 right-0 size-96 opacity-30" />
            <nav aria-label="Mobile navigation" className="relative flex flex-1 flex-col justify-center">
              {navItems.map((item, index) => (
                <motion.div key={item.to} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + index * 0.045 }}>
                  <Link
                    to={item.to}
                    onClick={() => handleNavClick(item.to)}
                    className="flex items-center justify-between border-b border-cream/12 py-4 font-display text-[clamp(2rem,9vw,4rem)] font-semibold leading-none tracking-[-0.05em] text-cream"
                  >
                    {item.label}
                    <span className="font-mono text-xs font-normal tracking-normal text-brand-orange">0{index + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="relative mt-8 flex flex-col gap-4 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/contact"
                onClick={() => handleNavClick("/contact")}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-orange px-6 text-xs font-bold tracking-[0.12em] text-ink uppercase"
              >
                Let’s Talk <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a href="mailto:teamvybecreatives@gmail.com" className="text-sm text-cream/60 hover:text-brand-gold">
                teamvybecreatives@gmail.com
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
