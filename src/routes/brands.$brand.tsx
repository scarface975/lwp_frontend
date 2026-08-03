import { createFileRoute, notFound } from "@tanstack/react-router";
import { CTALink } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BRANDS, PROJECTS } from "@/lib/site";

export const Route = createFileRoute("/brands/$brand")({
  loader: ({ params }) => {
    const brand = BRANDS.find((b) => b.slug === params.brand);
    if (!brand) throw notFound();
    return { brand };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Brand not found | LWP Live" }, { name: "robots", content: "noindex" }] };
    }
    const { brand } = loaderData;
    const title = `${brand.name} — ${brand.title} | LWP Live`;
    return {
      meta: [
        { title },
        { name: "description", content: brand.description },
        { property: "og:title", content: title },
        { property: "og:description", content: brand.description },
      ],
    };
  },
  component: BrandPage,
});

function BrandPage() {
  const { brand } = Route.useLoaderData();

  return (
    <>
      <PageHero
        eyebrow={`LWP Group · ${brand.name}`}
        title={brand.title}
        intro={brand.description}
        image={brand.image}
        alt={`${brand.name} production`}
      >
        <CTALink to="/contact">Start a Conversation</CTALink>
        <CTALink to="/brands" variant="outline">
          All Brands
        </CTALink>
      </PageHero>

      <section className="section-pad">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow" style={{ color: brand.accentVar }}>
              Capabilities
            </p>
            <h2 className="mt-5 text-3xl leading-[1.06] sm:text-4xl">
              {brand.lines.map((l: string) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
              {brand.capabilities.map((c: string) => (
                <li key={c} className="bg-surface/70 p-7 text-sm text-muted-foreground">
                  <span
                    className="mb-4 block h-px w-8"
                    style={{ background: brand.accentVar }}
                    aria-hidden="true"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Selected Work</p>
            <h2 className="mt-5 text-3xl sm:text-4xl">Recent productions.</h2>
          </Reveal>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 90} className="zoom-media lift overflow-hidden rounded-2xl border border-border">
                <img
                  src={p.image}
                  alt={`${p.name} for ${p.client}`}
                  width={1600}
                  height={1050}
                  loading="lazy"
                  className="aspect-3/2 w-full object-cover"
                />
                <div className="bg-surface p-7">
                  <p className="eyebrow">{p.client}</p>
                  <h3 className="mt-3 text-lg leading-tight">{p.name}</h3>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <Reveal className="shell text-center">
          <h2 className="mx-auto max-w-2xl text-3xl leading-[1.05] text-balance sm:text-4xl lg:text-5xl">
            Let's Create Something Extraordinary.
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
