import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { CTALink } from "./CTA";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-nav shadow-sm"
          : "border-b border-border/20 bg-background/40 backdrop-blur-md"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6 py-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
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

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.filter((n) => n.to !== "/contact").map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-semibold tracking-wide text-foreground/90 transition-colors hover:text-gold drop-shadow-xs"
              activeProps={{ className: "text-gold font-bold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />
          <CTALink to="/contact" variant="outline" className="hidden px-5 py-2.5 lg:inline-flex">
            Contact Us
          </CTALink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass-nav lg:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col gap-1 pb-6">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-base text-muted-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
