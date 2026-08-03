import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  gold: "bg-gold text-primary-foreground shadow-sm hover:brightness-110 hover:shadow-[0_18px_40px_-18px_var(--gold)]",
  outline: "border border-border/80 bg-background/50 backdrop-blur-xs text-foreground hover:border-gold hover:text-gold",
  ghost: "text-foreground/80 hover:text-gold",
} as const;

export function CTALink({
  to,
  children,
  variant = "gold",
  className,
}: {
  to: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link to={to} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

export function CTAButton({
  children,
  variant = "gold",
  className,
  type = "submit",
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  type?: "submit" | "button";
}) {
  return (
    <button type={type} className={cn(base, variants[variant], className)}>
      {children}
    </button>
  );
}
