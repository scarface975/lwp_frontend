import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { CTALink } from "@/components/CTA";
import { Counter } from "@/components/Counter";
import { HeroVideo } from "@/components/HeroVideo";
import { LogoGrid, LogoMarquee } from "@/components/Logos";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/PageHero";
import { BRANDS, EXPERTISE, PROCESS, PROJECTS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LWP Live — India's Leading Event Production Company" },
      {
        name: "description",
        content:
          "Laughing Water Productions creates India's most memorable experiences — government events, corporate shows, concerts and artist management. Home to Iksha, Mineha and Kalanation.",
      },
      { property: "og:title", content: "LWP Live — India's Leading Event Production Company" },
      {
        property: "og:description",
        content:
          "Government events, corporate experiences, concerts and artist management, produced across 26+ cities in India.",
      },
    ],
  }),
  component: Home,
});

const STATS = [
  { value: 60, label: "Years of Collective Expertise" },
  { value: 26, label: "Locations Across the Globe" },
  { value: 200, label: "Talented Event Professionals" },
  { value: 100, label: "Partners" },
];

function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate scroll reveal opacity (0 at top, 1 as user scrolls down 220px)
  const heroOpacity = Math.min(1, Math.max(0, (scrollY - 10) / 200));
  const heroTranslateY = Math.max(0, 24 - (scrollY / 200) * 24);

  return (
    <>
      {/* HERO WITH PINNED VIDEO & SCROLL-REVEAL TEXT */}
      <section className="relative h-[180vh] w-full">
        <div className="sticky top-0 flex h-screen w-full items-end overflow-hidden pb-16 md:pb-24">
          <HeroVideo
            srcMp4="/assets/home/hero-loop.mp4"
            srcMp4Mobile="/assets/home/hero-loop-mobile.mp4"
            srcWebm="/assets/home/hero-loop.webm"
            poster="/assets/home/hero-poster.jpg"
            alt="A large illuminated event production stage at night"
          />

          {/* Dynamic Scroll Indicator shown when at top */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2 pb-6 pt-10 text-foreground/90 transition-opacity duration-300 bg-gradient-to-t from-background/85 via-background/30 to-transparent"
            style={{ opacity: scrollY < 40 ? 1 - scrollY / 40 : 0 }}
          >
            <span className="font-display text-xs font-medium tracking-[0.25em] uppercase text-foreground/90 drop-shadow-md">
              Scroll to Explore
            </span>
            <ChevronDown className="size-5 animate-bounce text-gold drop-shadow-md" />
          </div>

          <div
            className="shell z-10 transition-all duration-300 ease-out"
            style={{
              opacity: heroOpacity,
              transform: `translateY(${heroTranslateY}px)`,
              pointerEvents: heroOpacity > 0.3 ? "auto" : "none",
            }}
          >
            <div className="relative max-w-4xl rounded-3xl p-6 sm:p-8 -ml-6 sm:-ml-8 bg-[radial-gradient(ellipse_at_bottom_left,color-mix(in_oklab,var(--background)_90%,transparent)_0%,color-mix(in_oklab,var(--background)_50%,transparent)_60%,transparent_100%)]">
              <p className="eyebrow drop-shadow-xs">Laughing Water Productions</p>
              <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[0.98] text-balance sm:text-6xl lg:text-[4.4rem] drop-shadow-sm">
                Creating India's Most Memorable Experiences.
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-foreground/85 font-medium sm:text-base drop-shadow-xs">
                Government Events • Corporate Experiences • Concerts • Artist Management
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <CTALink to="/portfolio">Explore Our Work</CTALink>
                <CTALink to="/contact" variant="outline">
                  Contact Us
                </CTALink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="border-y border-border">
        <div className="shell">
          <p className="eyebrow pt-12">Trusted By</p>
        </div>
        <LogoMarquee />
      </section>

      {/* ABOUT */}
      <section className="section-pad">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="zoom-media rounded-2xl">
            <img
              src="/assets/about/team-group.webp"
              alt="The Laughing Water Productions team on site at a production"
              width={1408}
              height={1600}
              loading="lazy"
              className="aspect-4/5 w-full rounded-2xl object-cover"
            />
          </Reveal>
          <div>
            <SectionHead
              eyebrow="About LWP"
              title="A production house built on show days, not slide decks."
            />
            <Reveal delay={80} className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Laughing Water Productions began with a small crew, a rented console and one government
                commission nobody else wanted to take on. That show ran to the second. Two decades later,
                the same discipline runs through everything we build.
              </p>
              <p>
                Today LWP is a group of three specialist brands — Iksha for technology and immersive
                production, Mineha for luxury celebrations, Kalanation for arts and culture — supported by
                one shared production spine of engineers, designers and show callers across 26 cities.
              </p>
            </Reveal>
            <Reveal delay={140} className="mt-9">
              <CTALink to="/about" variant="outline">
                Know Our Story
              </CTALink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="border-y border-border bg-surface/40">
        <div className="shell grid grid-cols-2 gap-10 py-16 md:grid-cols-4 md:py-24">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <p className="font-display text-4xl font-black tracking-tight text-gold sm:text-5xl lg:text-6xl">
                <Counter to={s.value} />
              </p>
              <p className="mt-3 text-xs leading-relaxed tracking-wide text-muted-foreground uppercase">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BRANDS */}
      <section className="section-pad">
        <div className="shell">
          <SectionHead
            eyebrow="Our Brands"
            title="Three specialist brands. One production standard."
            intro="LWP operates as an umbrella group. Each brand owns its craft, its clients and its creative language."
          />
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {BRANDS.map((brand, i) => (
            <div key={brand.slug} className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal
                className={`zoom-media relative rounded-2xl ${i % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <img
                  src={brand.image}
                  alt={`${brand.name} — ${brand.title}`}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="aspect-4/3 w-full rounded-2xl object-cover"
                />
                <span
                  className="absolute bottom-0 left-0 h-1 w-28 rounded-tr-full"
                  style={{ background: brand.accentVar }}
                />
              </Reveal>
              <Reveal delay={100}>
                <p
                  className="font-display text-xs font-bold tracking-[0.3em] uppercase"
                  style={{ color: brand.accentVar }}
                >
                  {brand.name}
                </p>
                <h3 className="mt-5 text-3xl leading-[1.05] sm:text-4xl lg:text-[2.7rem]">
                  {brand.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                  {brand.description}
                </p>
                {"externalUrl" in brand && brand.externalUrl ? (
                  <a
                    href={brand.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    style={{ color: brand.accentVar }}
                  >
                    Explore {brand.name}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                ) : (
                  <Link
                    to="/brands/$brand"
                    params={{ brand: brand.slug }}
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    style={{ color: brand.accentVar }}
                  >
                    Explore {brand.name}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                )}
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE CREATE */}
      <section className="section-pad border-t border-border">
        <div className="shell">
          <SectionHead eyebrow="What We Create" title="Six disciplines, one accountable team." />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERTISE.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={(i % 3) * 90}>
                <Link
                  to="/expertise"
                  className="zoom-media lift group relative block h-full overflow-hidden rounded-2xl border border-border"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-background/90 via-background/40 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-background/50 backdrop-blur-md border border-border/40 p-4 shadow-xs transition-colors group-hover:bg-background/75">
                    <h3 className="text-lg font-bold leading-tight text-foreground">{item.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell">
          <SectionHead eyebrow="Featured Work" title="Selected productions." />
        </div>
        <div className="mt-16 space-y-20 md:space-y-28">
          {PROJECTS.map((p, i) => (
            <div key={p.slug} className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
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
              <Reveal delay={100}>
                <p className="eyebrow">{p.client}</p>
                <h3 className="mt-4 text-3xl leading-[1.06] sm:text-4xl">{p.name}</h3>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">{p.summary}</p>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3 text-sm font-semibold text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-primary-foreground"
                >
                  View Full Gallery
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad border-t border-border">
        <div className="shell">
          <SectionHead eyebrow="Why LWP" title="One process, from concept to impact." />
          <ol className="mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 90} className="relative md:pr-6">
                <span className="hidden md:block absolute top-2.5 left-3 h-px w-full bg-border" />
                <span className="relative z-10 block size-2.5 rounded-full bg-gold" />
                <h3 className="mt-6 text-lg">{p.step}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="section-pad border-t border-border">
        <div className="shell">
          <SectionHead eyebrow="Clients" title="Institutions, governments and brands." />
          <Reveal className="mt-14">
            <LogoGrid />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-pad border-t border-border">
        <Reveal className="shell text-center">
          <h2 className="mx-auto max-w-3xl text-4xl leading-[1.03] text-balance sm:text-5xl lg:text-6xl">
            Let's Create Something Extraordinary.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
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
