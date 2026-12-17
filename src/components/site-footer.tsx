import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { services } from "@/lib/content";
import { STUDIO_INFO } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t border-cream/12 bg-surface-charcoal pb-10 pt-16 text-cream sm:pt-24">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Vybe Creatives home">
              <BrandLogo className="w-44 sm:w-48" />
            </Link>
            <p className="mt-8 max-w-md font-display text-2xl font-medium leading-tight tracking-[-0.035em] text-cream/90">
              Good ideas. Bold creativity. Technology that moves things forward.
            </p>
            <div className="mt-8 space-y-3 text-sm text-cream/60">
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span>{STUDIO_INFO.locationLabel}</span>
              </p>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="group inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-brand-gold"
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
                {[
                  ["Home", "/"],
                  ["About", "/about"],
                  ["Services", "/services"],
                  ["Process", "/process"],
                  ["Our Work", "/work"],
                ].map(([label, to]) => (
                  <li key={to}>
                    <Link to={to as "/"} className="transition-colors hover:text-brand-gold">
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
                    <Link to="/services" search={{ service: service.id }} className="transition-colors hover:text-brand-gold">
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-cream/40">Start a conversation</p>
              <p className="mt-5 max-w-[15rem] text-sm leading-6 text-cream/60">
                Have a brand, website, AI workflow, or mobile product in mind? Let’s give it a direction.
              </p>
              <Link
                to="/contact"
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
          <p>Creative Technology Studio · BTM Layout, Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
