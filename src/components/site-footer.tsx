import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { services } from "@/lib/content";
import { STUDIO_INFO } from "@/lib/seo";

export function SiteFooter() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const scrollToTop = (target: string) => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: pathname === target ? "smooth" : "auto" });
    }
  };

  return (
    <footer className="border-t border-cream/12 bg-surface-charcoal pb-10 pt-16 text-cream sm:pt-24">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Vybe Creatives home" onClick={() => scrollToTop("/")}>
              <BrandLogo className="w-44 sm:w-48" />
            </Link>
            <p className="mt-7 max-w-md font-display text-xl font-medium leading-snug tracking-[-0.03em] text-cream/90">
              Good ideas. Bold creativity. Technology that moves things forward.
            </p>
            <div className="mt-8">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="group inline-flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-brand-gold"
              >
                {STUDIO_INFO.email}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow text-cream/40">Studio</p>
              <ul className="mt-5 space-y-3 text-sm text-cream/70">
                {([
                  ["Home", "/"],
                  ["About", "/about"],
                  ["Services", "/services"],
                  ["Process", "/process"],
                  ["Our Work", "/work"],
                ] as const).map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} onClick={() => scrollToTop(to)} className="transition-colors hover:text-brand-gold">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-cream/40">Services</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-cream/70 sm:grid-cols-1">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link to="/services" search={{ service: service.id }} onClick={() => scrollToTop("/services")} className="transition-colors hover:text-brand-gold">
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-cream/40">Start a conversation</p>
              <p className="mt-5 max-w-[17rem] text-sm leading-6 text-cream/60">
                Have a website in mind, a brand to build, a marketing campaign to launch, content to create, an app to build, or a process you want to automate? Tell us what you’re thinking.
              </p>
              <Link
                to="/contact"
                onClick={() => scrollToTop("/contact")}
                className="group mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-orange px-5 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-brand-gold"
              >
                Let’s Talk
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-cream/10 pt-6 text-[10px] font-medium tracking-[0.12em] text-cream/40 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vybe Creatives. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
