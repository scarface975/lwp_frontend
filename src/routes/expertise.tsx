import { createFileRoute } from "@tanstack/react-router";
import { CTALink } from "@/components/CTA";
import { PageHero, SectionHead } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EXPERTISE, PROCESS } from "@/lib/site";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title: "Our Expertise — Government, Corporate & Live Events | LWP Live" },
      {
        name: "description",
        content:
          "Government events, corporate shows, concerts, public celebrations, artist management and brand experiences produced across India.",
      },
      { property: "og:title", content: "Our Expertise | LWP Live" },
      {
        property: "og:description",
        content: "Six live-event disciplines delivered by one accountable production group.",
      },
    ],
  }),
  component: Expertise,
});

function Expertise() {
  return (
    <>
      <PageHero
        eyebrow="Our Expertise"
        title="Six disciplines. One production standard."
        intro="From protocol-bound state ceremonies to ticketed concerts, every format we take on runs on the same planning spine."
        image="/assets/services/corporate.jpg"
        alt="A corporate keynote stage with a full audience"
      />

      <section className="section-pad">
        <div className="shell space-y-16 md:space-y-24">
          {EXPERTISE.map((item, i) => (
            <div key={item.slug} id={item.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={`zoom-media rounded-2xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-4/3 w-full rounded-2xl object-cover"
                />
              </Reveal>
              <Reveal delay={90}>
                <p className="eyebrow">0{i + 1}</p>
                <h2 className="mt-4 text-3xl leading-[1.06] sm:text-4xl">{item.title}</h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell">
          <SectionHead eyebrow="How We Work" title="The same five stages, every time." />
          <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 80} className="relative md:pr-6">
                <span className="hidden md:block absolute top-2.5 left-3 h-px w-full bg-border" />
                <span className="relative z-10 block size-2.5 rounded-full bg-gold" />
                <h3 className="mt-6 text-lg">{p.step}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <Reveal className="shell text-center">
          <h2 className="mx-auto max-w-2xl text-3xl leading-[1.05] text-balance sm:text-4xl lg:text-5xl">
            Tell us the brief. We'll tell you what it takes.
          </h2>
          <div className="mt-9 flex justify-center">
            <CTALink to="/contact">Contact Us</CTALink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
