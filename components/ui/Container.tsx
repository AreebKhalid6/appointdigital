import { cn } from "@/lib/utils";

/**
 * Full-bleed content wrapper. The site runs edge-to-edge, so this only
 * supplies the responsive side gutters — no max-width clamp.
 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24",
        className,
      )}
    >
      {children}
    </div>
  );
}
