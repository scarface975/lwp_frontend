import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { BRANDS, CONTACT, NAV, SOCIALS } from "@/lib/site";

const ICONS: Record<string, typeof Instagram> = {
  Facebook,
  Instagram,
  YouTube: Youtube,
  "X (Twitter)": Twitter,
};

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <Link to="/" className="inline-block">
            <img
              src="/assets/logo-light.png"
              alt="Laughing Water Productions"
              className="h-10 w-auto object-contain logo-light-img"
            />
            <img
              src="/assets/logo-dark.png"
              alt="Laughing Water Productions"
              className="h-10 w-auto object-contain logo-dark-img"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Laughing Water Productions — event production, technology and artist management across India.
          </p>
          <address className="mt-6 text-sm not-italic leading-relaxed text-muted-foreground">
            {CONTACT.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Navigate</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground transition-colors hover:text-interactive">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Our Brands</p>
          <ul className="mt-5 space-y-3 text-sm">
            {BRANDS.map((b) => (
              <li key={b.slug}>
                <Link
                  to="/brands/$brand"
                  params={{ brand: b.slug }}
                  className="text-muted-foreground transition-colors hover:text-interactive"
                >
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Working Hours</p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {CONTACT.hours}
            <br />
            {CONTACT.hoursClosed}
          </p>
          <div className="mt-5 space-y-1">
            <a
              href="mailto:studio@lwplive.in"
              className="block text-sm text-foreground transition-colors hover:text-interactive"
            >
              studio@lwplive.in
            </a>
            <a
              href={CONTACT.phoneTel}
              className="block text-sm text-foreground transition-colors hover:text-interactive"
            >
              Phone: {CONTACT.phone}
            </a>
          </div>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, href }) => {
              const Icon = ICONS[label]!;
              return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-interactive hover:text-interactive"
              >
                <Icon className="size-4" />
              </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>©Laughing Water Productions. All Rights Reserved {new Date().getFullYear()}</p>
        <p>Iksha · Mineha · Kalanation</p>
      </div>
    </footer>
  );
}
