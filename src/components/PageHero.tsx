import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  alt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  alt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden pt-32 pb-16 md:min-h-[70vh] md:pb-24">
      <img
        src={image}
        alt={alt}
        width={1600}
        height={1050}
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div className="page-hero-scrim absolute inset-0 -z-10 pointer-events-none" />
      <div className="hero-left-scrim absolute inset-0 -z-10 pointer-events-none" />
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.02] text-balance sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">{intro}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 text-3xl leading-[1.06] text-balance sm:text-4xl lg:text-[2.9rem]">{title}</h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}
