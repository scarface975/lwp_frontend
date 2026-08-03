import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CTALink } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ARCHIVE_PHOTOS, PROJECTS } from "@/lib/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Event Productions Across India | LWP Live" },
      {
        name: "description",
        content:
          "Case studies from LWP productions: national summits, terminal inaugurations, state cultural festivals, concerts and brand experiences.",
      },
      { property: "og:title", content: "Portfolio | LWP Live" },
      {
        property: "og:description",
        content: "Selected case studies from 200+ productions across 26 Indian cities.",
      },
    ],
  }),
  component: Portfolio,
});

const CATEGORIES = ["All", "Government", "Corporate", "Culture"] as const;

function Portfolio() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const featured = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);
  const galleryItems = active === "All" ? ARCHIVE_PHOTOS : ARCHIVE_PHOTOS.filter((g) => g.category === active);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Two hundred productions. Zero missed cues."
        intro="A selection of the work we can show publicly — summits, ceremonies, festivals and concerts."
        image="/assets/projects/bial/hero.webp"
        alt="An outdoor event experience produced for Bangalore International Airport"
      />

      <section className="section-pad">
        <div className="shell">
          <Reveal className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                  active === c
                    ? "border-gold bg-gold text-primary-foreground shadow-xs"
                    : "border-border text-muted-foreground hover:border-interactive hover:text-interactive"
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          <div className="mt-16 space-y-20 md:space-y-28">
            {featured.map((p, i) => (
              <div key={p.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal className={`zoom-media rounded-2xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={p.image}
                    alt={`${p.name} for ${p.client}`}
                    width={1600}
                    height={1050}
                    loading="lazy"
                    className="aspect-3/2 w-full rounded-2xl object-cover"
                  />
                </Reveal>
                <Reveal delay={90}>
                  <p className="eyebrow">
                    {p.client} · {p.category}
                  </p>
                  <h2 className="mt-4 text-3xl leading-[1.06] sm:text-4xl">{p.name}</h2>
                  <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/projects/$slug"
                      params={{ slug: p.slug }}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3 text-sm font-semibold text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-primary-foreground"
                    >
                      View Full Gallery
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            ))}
            {featured.length === 0 && (
              <p className="text-sm text-muted-foreground">No featured case studies in this category yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* GALLERY ARCHIVE */}
      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Gallery</p>
            <h2 className="mt-5 text-3xl sm:text-4xl">From the archive.</h2>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((g, i) => (
              <Reveal
                as="li"
                key={`${g.id}-${i}`}
                delay={(i % 3) * 80}
                className="zoom-media lift overflow-hidden rounded-2xl border border-border"
              >
                <img
                  src={g.image}
                  alt={g.title}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover"
                />
                <div className="bg-surface p-6">
                  <p className="eyebrow">{g.category}</p>
                  <h3 className="mt-3 text-base font-semibold leading-tight">{g.title}</h3>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
