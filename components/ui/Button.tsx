import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "gradient" | "dark" | "soft" | "light" | "outline" | "outline-dark" | "ghost";

// `cn` concatenates rather than merging, so a display utility passed through
// `className` sits alongside this `inline-flex` and the cascade — not argument
// order — picks the winner. `hidden` handed in here loses. Wrap the button in
// an element that carries the breakpoint instead.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-violet";

const sizes = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-[52px] px-7 text-[15px]",
};

const variants: Record<Variant, string> = {
  gradient:
    "bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.7)] hover:shadow-[0_12px_32px_-8px_rgba(124,58,237,0.9)] hover:-translate-y-0.5",
  dark: "bg-ink-900 text-white hover:bg-ink-800 hover:-translate-y-0.5",
  // A filled but quiet button, for the plan cards that are not the featured
  // one: it still reads as the card's primary action without six of them
  // competing with the one plan we actually want chosen.
  soft: "bg-violet-50 text-brand-violet hover:bg-violet-100",
  // For the closing CTA card, which is the brand gradient itself — a gradient
  // button on a gradient card has nothing to stand on.
  light: "bg-white text-brand-violet hover:-translate-y-0.5 hover:bg-white/90",
  outline:
    "border border-mist-300 bg-white text-slate-heading hover:border-brand-violet hover:text-brand-violet",
  "outline-dark":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  ghost: "text-brand-violet hover:gap-3",
};

export function Button({
  href,
  children,
  variant = "gradient",
  size = "md",
  arrow = false,
  className,
  type,
  onClick,
  ...rest
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  // Widened past the button element so a link-rendered Button can carry one
  // too — the mobile drawer needs its CTA to close the drawer as it navigates.
  onClick?: React.MouseEventHandler<HTMLElement>;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick">) {
  const classes = cn(base, sizes[size], variants[variant], className);
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 shrink-0" strokeWidth={2.5} />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={classes} onClick={onClick} {...rest}>
      {inner}
    </button>
  );
}
