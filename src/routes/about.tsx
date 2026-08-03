import { createFileRoute } from "@tanstack/react-router";
import { CTALink } from "@/components/CTA";
import { PageHero, SectionHead } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FOUNDER, MISSION_VISION, TEAM, WHY_US } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About LWP — Our Story | Laughing Water Productions" },
      {
        name: "description",
        content:
          "Two decades of live production across India. The story, timeline, leadership and values behind Laughing Water Productions.",
      },
      { property: "og:title", content: "About LWP — Our Story" },
      {
        property: "og:description",
        content: "The story, timeline, leadership and values behind Laughing Water Productions.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About LWP"
        title="Twenty years of show days."
        intro="Laughing Water Productions is an event production group built around one belief: the audience should never see the machinery."
        image="/assets/about/team-group.webp"
        alt="The Laughing Water Productions team on site at a production"
      />

      <section className="section-pad">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHead eyebrow="Our Story" title="A dynamic and innovative event management company." />
          <Reveal delay={80} className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Laughing Water Productions is a dynamic and innovative event management company dedicated to
              transforming ideas into unforgettable experiences. With a foundation built on creativity,
              expertise and unwavering commitment to excellence, we have established ourselves as a trusted
              partner for events across India.
            </p>
            <p>
              From corporate conferences to grand celebrations, we craft bespoke solutions tailored to meet
              unique requirements while maintaining the highest standards of quality and professionalism.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="zoom-media rounded-2xl">
            <img
              src="/assets/about/vidhana-soudha.webp"
              alt="Vidhana Soudha, Bengaluru — a state event produced by LWP"
              width={1400}
              height={1000}
              loading="lazy"
              className="aspect-4/3 w-full rounded-2xl object-cover"
            />
          </Reveal>
          <div>
            <SectionHead eyebrow="Mission & Vision" title="Why we do this." />
            <ul className="mt-8 space-y-6">
              {MISSION_VISION.map((m) => (
                <Reveal as="li" key={m.title}>
                  <h3 className="text-xl">{m.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.copy}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="shell">
          <SectionHead eyebrow="Why Choose Us" title="What clients rely on." />
          <ul className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {WHY_US.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 2) * 90} className="border-l-2 border-gold pl-6">
                <h3 className="text-lg">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{w.copy}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell">
          <SectionHead eyebrow="Leadership & Vision" title="The founder's journey." />
          <Reveal delay={80} className="mt-12 grid gap-10 lg:grid-cols-[18rem_1fr] lg:items-start lg:gap-16">
            {FOUNDER.photo ? (
              <img
                src={FOUNDER.photo}
                alt={FOUNDER.name}
                width={720}
                height={720}
                loading="lazy"
                className="aspect-square w-full max-w-xs rounded-2xl object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid aspect-square w-full max-w-xs place-items-center rounded-2xl border border-border bg-surface"
              >
                <span className="font-display text-5xl font-bold text-gold">SR</span>
              </div>
            )}
            <div>
              <p className="font-display text-2xl font-bold">{FOUNDER.name}</p>
              <p className="mt-2 text-sm text-gold">{FOUNDER.role}</p>
              <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
                {FOUNDER.bio.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="shell">
          <SectionHead eyebrow="Our Team" title="The people accountable for your show." />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((p, i) => (
              <Reveal as="li" key={p.name} delay={(i % 4) * 80} className="soft-card lift overflow-hidden p-0">
                <img
                  src={p.photo}
                  alt={p.name}
                  width={400}
                  height={400}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <div className="p-6">
                  <p className="font-display text-lg font-bold">{p.name}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{p.role}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <Reveal className="shell text-center">
          <h2 className="mx-auto max-w-2xl text-3xl leading-[1.05] text-balance sm:text-4xl lg:text-5xl">
            Let's talk about what you're planning.
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <CTALink to="/contact">Contact Us</CTALink>
            <CTALink to="/portfolio" variant="outline">
              View Portfolio
            </CTALink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
