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
