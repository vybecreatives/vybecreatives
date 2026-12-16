import { createFileRoute } from "@tanstack/react-router";
import { BrandIcon } from "@/components/brand";
import { CtaSection } from "@/components/cta-section";
import { PageHero, Reveal, SectionHeading } from "@/components/motion-primitives";
import { WhySection } from "@/components/why-section";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Vybe Creatives" },
    { name: "description", content: "Creativity is our language. Impact is our goal. Discover the thinking and principles behind Vybe Creatives." },
    { property: "og:title", content: "About Vybe Creatives" },
    { property: "og:description", content: "We think differently, create fearlessly, and design with purpose." },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Vybe / Creative with purpose" title={<>Creativity is<br />our language.<br /><span className="text-gradient-brand">Impact is our goal.</span></>} copy="A creative studio for brands that want more than something that simply looks good." />
      <section className="bg-cream py-24 text-ink sm:py-36">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-ink/45">( Our perspective )</p>
            <Reveal className="mt-8"><h2 className="font-display text-[clamp(2.3rem,4.6vw,4.8rem)] font-semibold leading-[1.02] tracking-[-0.055em]">We don’t follow the vision. We help create it.</h2></Reveal>
            <div className="mt-12 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-ink/65">Vybe Creatives brings strategy and imagination into the same room. We shape identities, stories, and digital experiences around what makes a brand genuinely different.</p>
              <p className="text-base leading-7 text-ink/65">Our approach is collaborative and curious. We ask the right questions, challenge the obvious answer, and stay focused on work that communicates clearly and feels unmistakably yours.</p>
            </div>
          </div>
          <div className="relative flex min-h-80 items-center justify-center overflow-hidden bg-ink lg:col-span-5">
            <div className="brand-glow absolute size-[30rem] opacity-40" />
            <BrandIcon className="relative w-72 max-w-[75%]" />
          </div>
        </div>
      </section>
      <section className="bg-brand-orange py-24 text-ink sm:py-32">
        <div className="shell">
          <p className="eyebrow text-ink/50">( Manifesto )</p>
          <div className="mt-10 border-t border-ink/20">
            {["Think different.", "Create fearlessly.", "Design with purpose.", "Make an impact."].map((line, index) => (
              <Reveal key={line} delay={index * 0.06} className="border-b border-ink/20 py-5 sm:py-7"><p className="font-display text-[clamp(2.2rem,6vw,6rem)] font-bold uppercase leading-none tracking-[-0.06em]">{line}</p></Reveal>
            ))}
          </div>
        </div>
      </section>
      <WhySection />
      <section className="bg-cream py-24 text-ink sm:py-32">
        <div className="shell"><SectionHeading eyebrow="( The standard )" title={<>Not decoration.<br />Direction.</>} copy="Good creative work is expressive and useful. It gives people something to remember and gives your brand a clearer way forward." /></div>
      </section>
      <CtaSection />
    </>
  );
}
