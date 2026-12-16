import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { z } from "zod";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/motion-primitives";
import { services } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.string().default("").catch("") }),
  head: () => ({ meta: [
    { title: "Start a Project — Vybe Creatives" },
    { name: "description", content: "Tell Vybe Creatives about your next brand, design, content, website, or campaign project." },
    { property: "og:title", content: "Your Next Big Idea Starts Here — Vybe Creatives" },
    { property: "og:description", content: "Have a vision in mind? Let’s turn it into something extraordinary." },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  const initialService = services.some((item) => item.title === service) ? service : "";
  return (
    <>
      <PageHero eyebrow="Contact / Start a conversation" title={<>Your next big idea<br /><span className="text-gradient-brand">starts here.</span></>} copy="Have a vision in mind? Tell us what you’re imagining, changing, or building. Let’s give it a direction." />
      <section className="bg-background py-20 text-cream sm:py-28">
        <div className="shell grid gap-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-brand-gold">( Let’s talk )</p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.05em]">Bring the brief.<br />Or just the idea.</h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-cream/55">A few details are enough to begin. Share as much as you know and leave the rest open for conversation.</p>
            <div className="mt-12 border-t border-cream/15 pt-7">
              <Mail className="size-5 text-brand-orange" aria-hidden="true" />
              <p className="mt-4 text-[10px] font-semibold tracking-[0.12em] text-cream/40 uppercase">Email us directly</p>
              <a href="mailto:teamvybecreatives@gmail.com" className="group mt-2 inline-flex items-center gap-2 break-all text-sm text-cream/75 hover:text-brand-gold">teamvybecreatives@gmail.com <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
            </div>
          </div>
          <div className="relative lg:col-span-8"><EnquiryForm initialService={initialService} /></div>
        </div>
      </section>
    </>
  );
}
