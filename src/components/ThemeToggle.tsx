import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    // Sync React state with initial DOM state (set by head script or localStorage)
    const isLight = document.documentElement.classList.contains("light");
    if (isLight) {
      setTheme("light");
    } else {
      const stored = window.localStorage.getItem("lwp-theme") as Theme | null;
      if (stored === "light" || (!stored && window.matchMedia("(prefers-color-scheme: light)").matches)) {
        setTheme("light");
        document.documentElement.classList.add("light");
      }
    }
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    window.localStorage.setItem("lwp-theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative grid size-10 place-items-center rounded-full border border-border/80 bg-background/50 backdrop-blur-xs text-foreground transition-all duration-300 hover:border-gold hover:text-gold ${className}`}
    >
      {theme === "dark" ? (
        <Sun className="size-4.5 transition-transform duration-300 rotate-0 scale-100" />
      ) : (
        <Moon className="size-4.5 transition-transform duration-300 rotate-0 scale-100" />
      )}
    </button>
  );
}
