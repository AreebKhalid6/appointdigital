import * as Lucide from "lucide-react";
import type { LucideProps } from "lucide-react";

/** Maps the string icon names stored in lib/site.ts to Lucide components. */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = (Lucide as unknown as Record<string, React.ComponentType<LucideProps>>)[name];
  if (!Cmp) return <Lucide.Circle {...props} />;
  return <Cmp {...props} />;
}

export const tints: Record<string, string> = {
  violet: "bg-violet-100 text-violet-600",
  blue: "bg-blue-100 text-blue-600",
  emerald: "bg-emerald-100 text-emerald-600",
  rose: "bg-rose-100 text-rose-500",
  purple: "bg-purple-100 text-purple-600",
  pink: "bg-pink-100 text-pink-500",
  orange: "bg-orange-100 text-orange-500",
};

/**
 * The dark-section accent set from the services design: each service and
 * process step owns a colour that drives its icon tile, its glow, its check
 * marks and its link. Kept beside `tints` (the light-section equivalent) so
 * the two palettes stay together.
 */
export const accents: Record<
  string,
  { grad: string; text: string; glow: string; shadow: string }
> = {
  violet: {
    grad: "from-[#8b5cf6] to-[#6d28d9]",
    text: "text-[#a78bfa]",
    glow: "rgba(139,92,246,0.5)",
    shadow: "shadow-[0_10px_30px_-8px_rgba(139,92,246,0.9)]",
  },
  blue: {
    grad: "from-[#3b82f6] to-[#1d4ed8]",
    text: "text-[#60a5fa]",
    glow: "rgba(59,130,246,0.5)",
    shadow: "shadow-[0_10px_30px_-8px_rgba(59,130,246,0.9)]",
  },
  emerald: {
    grad: "from-[#10b981] to-[#047857]",
    text: "text-[#34d399]",
    glow: "rgba(16,185,129,0.45)",
    shadow: "shadow-[0_10px_30px_-8px_rgba(16,185,129,0.9)]",
  },
  orange: {
    grad: "from-[#f97316] to-[#9a3412]",
    text: "text-[#fb923c]",
    glow: "rgba(249,115,22,0.45)",
    shadow: "shadow-[0_10px_30px_-8px_rgba(249,115,22,0.9)]",
  },
  purple: {
    grad: "from-[#a855f7] to-[#5b21b6]",
    text: "text-[#c084fc]",
    glow: "rgba(168,85,247,0.5)",
    shadow: "shadow-[0_10px_30px_-8px_rgba(168,85,247,0.9)]",
  },
  magenta: {
    grad: "from-[#e879f9] to-[#a21caf]",
    text: "text-[#f0abfc]",
    glow: "rgba(232,121,249,0.5)",
    shadow: "shadow-[0_10px_30px_-8px_rgba(232,121,249,0.9)]",
  },
};
