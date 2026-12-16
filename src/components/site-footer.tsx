import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { services } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-cream/10 bg-background pb-8 pt-16 text-cream sm:pt-24">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Vybe Creatives home"><BrandLogo className="w-48" /></Link>
            <p className="mt-8 max-w-sm font-display text-2xl font-medium leading-tight tracking-[-0.035em] text-cream/85">Good ideas deserve<br />great execution.</p>
            <a href="mailto:teamvybecreatives@gmail.com" className="group mt-8 inline-flex items-center gap-2 text-sm text-cream/55 transition-colors hover:text-brand-gold">
              teamvybecreatives@gmail.com <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow text-cream/35">Explore</p>
              <ul className="mt-5 space-y-3 text-sm text-cream/65">
                {[['About','/about'],['Services','/services'],['Our work','/work'],['Process','/process'],['Contact','/contact']].map(([label,to]) => (
                  <li key={to}><Link to={to as "/about"} className="transition-colors hover:text-brand-gold">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-cream/35">Capabilities</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-cream/65 sm:grid-cols-1">
                {services.slice(0, 6).map((service) => (
                  <li key={service.id}><Link to="/services" search={{ service: service.id }} className="transition-colors hover:text-brand-gold">{service.shortTitle}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-cream/35">Start here</p>
              <p className="mt-5 max-w-[15rem] text-sm leading-6 text-cream/55">Have a brief, a rough idea, or simply a feeling? Let’s give it a direction.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-brand-gold uppercase">Start a project <ArrowUpRight className="size-4" /></Link>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-cream/10 pt-6 text-[10px] font-medium tracking-[0.12em] text-cream/35 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vybe Creatives. All rights reserved.</p>
          <p>Create the Vybe.</p>
        </div>
      </div>
    </footer>
  );
}
