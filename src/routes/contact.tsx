import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CTAButton } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BRANDS, CONTACT } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact LWP Live — Event Production Enquiries" },
      {
        name: "description",
        content:
          "Talk to Laughing Water Productions in Bengaluru about government, corporate, concert, wedding and cultural event production across India.",
      },
      { property: "og:title", content: "Contact LWP Live" },
      {
        property: "og:description",
        content: "Share your brief with the LWP production team in Bengaluru.",
      },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "w-full rounded-2xl border border-input bg-surface/60 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-interactive focus:outline-none focus:ring-2 focus:ring-ring/40 transition-colors";

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Create Something Extraordinary."
        intro="Tell us the date, the city and the audience. We'll come back with what it takes."
        image="/assets/projects/npci/hero.webp"
        alt="Mr. Kunal Shah speaking on stage at NPCI Fintech Day, produced by LWP"
      />

      <section className="section-pad">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal className="soft-card p-8 md:p-10">
            <h2 className="text-2xl sm:text-3xl">Share your brief</h2>
            <form
              className="mt-8 grid gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget as HTMLFormElement;
                const formData = new FormData(form);
                const name = formData.get("name") as string;
                const email = formData.get("email") as string;
                const org = formData.get("org") as string;
                const brand = formData.get("brand") as string;
                const message = formData.get("message") as string;

                const mailtoRecipient = CONTACT.email;
                const subject = encodeURIComponent(`Event Enquiry from ${name} (${org || "Client"})`);
                const body = encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nOrganisation: ${org || "N/A"}\nInterested In: ${brand}\n\nEvent Brief:\n${message}`
                );

                window.location.href = `mailto:${mailtoRecipient}?subject=${subject}&body=${body}`;
                setSent(true);
                toast.success(`Opening email client to send brief to ${mailtoRecipient}`);
                form.reset();
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    Name
                  </label>
                  <input id="name" name="name" required className={fieldClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className={fieldClass} placeholder="you@company.com" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="org" className="mb-2 block text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    Organisation
                  </label>
                  <input id="org" name="org" className={fieldClass} placeholder="Company or department" />
                </div>
                <div>
                  <label htmlFor="brand" className="mb-2 block text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    Interested in
                  </label>
                  <select id="brand" name="brand" className={fieldClass} defaultValue="LWP Live">
                    <option className="bg-surface text-foreground">LWP Live</option>
                    {BRANDS.map((b) => (
                      <option key={b.slug} className="bg-surface text-foreground">{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  About the event
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className={fieldClass}
                  placeholder="Format, city, expected dates and audience size"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <CTAButton>Send Enquiry</CTAButton>
                {sent && <span className="text-sm text-muted-foreground">Received — thank you.</span>}
              </div>
            </form>
          </Reveal>

          <div className="space-y-10">
            <Reveal delay={80}>
              <p className="eyebrow">Studio</p>
              <address className="mt-4 text-base leading-relaxed text-muted-foreground not-italic">
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div className="mt-5 space-y-2 text-base">
                <a href="mailto:studio@lwplive.in" className="block transition-colors hover:text-interactive">
                  studio@lwplive.in
                </a>
                <a href={CONTACT.phoneTel} className="block transition-colors hover:text-interactive">
                  Phone: {CONTACT.phone}
                </a>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="eyebrow">Working Hours</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {CONTACT.hours}
                <br />
                {CONTACT.hoursClosed}
              </p>
            </Reveal>

            <Reveal delay={200} className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="LWP Live studio location map"
                src={CONTACT.mapEmbed}
                loading="lazy"
                className="h-72 w-full"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
