import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "gradient" | "dark" | "soft" | "light" | "outline" | "outline-dark" | "ghost";

// `cn` concatenates rather than merging, so a display utility passed through
// `className` sits alongside this `inline-flex` and the cascade — not argument
// order — picks the winner. `hidden` handed in here loses. Wrap the button in
// an element that carries the breakpoint instead.
/*
 * The lift.
 *
 * Every call to action rises off the page on hover rather than changing
 * colour — the effect the client picked out, matched to their reference: a
 * 10px travel over half a second. The shadow deepens with it, which is what
 * makes it read as the button leaving the surface rather than sliding up it,
 * and it is suppressed for anyone who has asked for less motion.
 */
const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color,border-color,color] duration-500 ease-out will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-violet motion-safe:hover:-translate-y-2.5 motion-reduce:transition-none";

const sizes = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-[52px] px-7 text-[15px]",
};

const variants: Record<Variant, string> = {
  gradient:
    "bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.7)] hover:shadow-[0_22px_40px_-12px_rgba(124,58,237,0.85)]",
  dark: "bg-ink-900 text-white hover:bg-ink-800 hover:shadow-[0_22px_40px_-16px_rgba(5,5,12,0.75)]",
  // A filled but quiet button, for the plan cards that are not the featured
  // one: it still reads as the card's primary action without six of them
  // competing with the one plan we actually want chosen.
  soft: "bg-violet-50 text-brand-violet hover:bg-violet-100 hover:shadow-[0_18px_34px_-16px_rgba(124,58,237,0.5)]",
  // For the closing CTA card, which is the brand gradient itself — a gradient
  // button on a gradient card has nothing to stand on.
  light: "bg-white text-brand-violet hover:bg-white hover:shadow-[0_22px_40px_-14px_rgba(5,5,12,0.5)]",
  outline:
    "border border-mist-300 bg-white text-slate-heading hover:border-brand-violet hover:text-brand-violet hover:shadow-[0_18px_34px_-18px_rgba(124,58,237,0.6)]",
  "outline-dark":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5 hover:shadow-[0_18px_34px_-16px_rgba(0,0,0,0.7)]",
  // The one that does not lift: it is a text link wearing a button's name, and
  // a word floating off the line reads as a glitch. Its arrow steps out instead.
  ghost: "text-brand-violet hover:gap-3 motion-safe:hover:translate-y-0",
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
      {arrow && (
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-500 ease-out motion-safe:group-hover/btn:translate-x-1"
          strokeWidth={2.5}
        />
      )}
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
