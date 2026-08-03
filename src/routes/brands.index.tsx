import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTALink } from "@/components/CTA";
import { BRANDS } from "@/lib/site";

export const Route = createFileRoute("/brands/")({
  head: () => ({
    meta: [
      { title: "Our Brands — Iksha, Mineha & Kalanation | LWP Live" },
      {
        name: "description",
        content:
          "LWP is a group of three specialist brands: Iksha for immersive production technology, Mineha for luxury celebrations, Kalanation for arts and culture.",
      },
      { property: "og:title", content: "Our Brands — Iksha, Mineha & Kalanation" },
      {
        property: "og:description",
        content: "Three specialist event brands under one production group.",
      },
    ],
  }),
  component: BrandsIndex,
});

function BrandsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Our Brands"
        title="A group, not a service list."
        intro="Each LWP brand owns its craft, its clients and its creative language — backed by one shared engineering and production spine."
        image="/assets/brands/iksha.jpg"
        alt="An immersive projection installation produced by Iksha"
      />

      <section className="section-pad">
        <div className="space-y-20 md:space-y-28">
          {BRANDS.map((brand, i) => (
            <div key={brand.slug} className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={`zoom-media relative rounded-2xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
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
              <Reveal delay={90}>
                <p
                  className="font-display text-xs font-bold tracking-[0.3em] uppercase"
                  style={{ color: brand.accentVar }}
                >
                  {brand.name}
                </p>
                <h2 className="mt-5 text-3xl leading-[1.05] sm:text-4xl">{brand.title}</h2>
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

      <section className="section-pad border-t border-border">
        <Reveal className="shell text-center">
          <h2 className="mx-auto max-w-2xl text-3xl leading-[1.05] text-balance sm:text-4xl lg:text-5xl">
            Not sure which brand fits your brief?
          </h2>
          <div className="mt-9 flex justify-center">
            <CTALink to="/contact">Talk to LWP</CTALink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
