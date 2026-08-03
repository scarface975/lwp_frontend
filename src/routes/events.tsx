import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTALink } from "@/components/CTA";
import { PageHero, SectionHead } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EXPERTISE, PAST_EVENTS, UPCOMING_EVENTS } from "@/lib/site";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Upcoming & Past Productions | LWP Live" },
      {
        name: "description",
        content:
          "Upcoming and past LWP productions across India, with gallery highlights and delegate registration enquiries.",
      },
      { property: "og:title", content: "Events | LWP Live" },
      {
        property: "og:description",
        content: "Upcoming and past productions from Laughing Water Productions.",
      },
    ],
  }),
  component: Events,
});

function Events() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="What we're building next."
        intro="A running record of upcoming and recently delivered LWP productions."
        image="/assets/about/pan-india-event.webp"
        alt="An LWP-produced public event with dignitaries and a large audience"
      />

      <section className="section-pad">
        <div className="shell">
          <SectionHead
            eyebrow="Upcoming"
            title={`On the calendar — ${UPCOMING_EVENTS.length} events.`}
          />
          {UPCOMING_EVENTS.length === 0 && (
            <Reveal className="mt-12 rounded-3xl border border-border bg-surface/50 p-12 text-center">
              <p className="text-base text-muted-foreground">
                No upcoming events at the moment. Check back soon.
              </p>
            </Reveal>
          )}
          <Reveal className="mt-10">
            <CTALink to="/contact" variant="outline">
              Register interest
            </CTALink>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border bg-surface/30">
        <div className="shell">
          <SectionHead eyebrow="Past Events" title={`Recently delivered — ${PAST_EVENTS.length} events.`} />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {PAST_EVENTS.map((e, i) => (
              <Reveal as="li" key={`${e.name}-${e.city}`} delay={i * 80} className="soft-card lift p-8">
                <div className="flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3 py-1 text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="mt-5 text-2xl leading-tight">{e.name}</h3>
                <p className="mt-2 text-sm text-gold">{e.tagline}</p>
                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">Date</dt>
                    <dd className="mt-1 text-sm">{e.date}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">City</dt>
                    <dd className="mt-1 text-sm">{e.city}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">Venue</dt>
                    <dd className="mt-1 text-sm">{e.venue}</dd>
                  </div>
                </dl>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
                {"galleryUrl" in e && e.galleryUrl && (
                  <div className="mt-6 pt-5 border-t border-border/60">
                    <a
                      href={e.galleryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-xs font-semibold text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-primary-foreground"
                    >
                      View Event Gallery
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
