import { CLIENTS } from "@/lib/site";

export function LogoMarquee() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <div className="relative overflow-hidden py-8">
      <div className="marquee-track items-center gap-8 md:gap-12">
        {row.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex shrink-0 items-center justify-center gap-3.5 rounded-full border border-border/80 bg-surface/70 px-4 py-2 shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-gold/50 hover:bg-surface"
          >
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white p-1.5 shadow-xs">
              <img
                src={item.logo}
                alt={item.name}
                className="size-full object-contain"
                loading="lazy"
              />
            </div>
            <span className="font-display text-sm font-semibold whitespace-nowrap text-foreground/90 tracking-wide">
              {item.name}
            </span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}

export function LogoGrid() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {CLIENTS.map((item) => (
        <li
          key={item.name}
          className="group flex flex-col items-center justify-center rounded-2xl border border-border bg-surface/60 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-surface hover:shadow-lg"
        >
          <div className="flex size-20 items-center justify-center overflow-hidden rounded-full border border-border bg-white p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src={item.logo}
              alt={item.name}
              className="size-full object-contain"
              loading="lazy"
            />
          </div>
          <span className="mt-4 font-display text-xs font-semibold tracking-wide text-foreground/85 transition-colors duration-300 group-hover:text-gold md:text-sm">
            {item.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
