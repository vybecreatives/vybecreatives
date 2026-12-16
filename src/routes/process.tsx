import { createFileRoute } from "@tanstack/react-router";
import { CtaSection } from "@/components/cta-section";
import { PageHero, Reveal } from "@/components/motion-primitives";
import { ProcessSection } from "@/components/process-section";

export const Route = createFileRoute("/process")({
  head: () => ({ meta: [
    { title: "Our Process — Vybe Creatives" },
    { name: "description", content: "Discover, strategize, create, deliver: the collaborative Vybe Creatives process from first idea to final experience." },
    { property: "og:title", content: "From First Idea to Final Experience — Vybe Creatives" },
    { property: "og:description", content: "A clear, collaborative creative process built around your brand." },
  ] }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="Process / Clear from the start" title={<>From the first idea<br /><span className="text-gradient-brand">to the final experience.</span></>} copy="A thoughtful process keeps the work ambitious, the communication clear, and every creative decision connected to the goal." />
      <ProcessSection />
      <section className="bg-brand-orange py-24 text-ink sm:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <p className="eyebrow text-ink/50 lg:col-span-3">( Throughout the work )</p>
          <div className="lg:col-span-9">
            <h2 className="display-section">Clarity at<br />every stage.</h2>
            <div className="mt-12 grid gap-8 border-t border-ink/20 pt-8 sm:grid-cols-3">
              {[
                ["Shared direction", "The creative route stays connected to your goals, audience, and identity."],
                ["Open collaboration", "Your perspective is part of the process, not an afterthought at the end."],
                ["Considered delivery", "Final assets are refined for their intended formats and real-world use."],
              ].map(([title, text], index) => (
                <Reveal key={title} delay={index * 0.08}><h3 className="font-display text-2xl font-semibold tracking-[-0.04em]">{title}</h3><p className="mt-4 text-sm leading-6 text-ink/60">{text}</p></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
