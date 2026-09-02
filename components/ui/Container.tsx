import { cn } from "@/lib/utils";

/**
 * Content wrapper. Section backgrounds still run edge-to-edge — this clamps
 * only what sits inside them, so a headline on a 27" monitor stops stretching
 * to a line nobody can track back from. The 2xl gutter step is gone: past
 * 1400px the clamp is what creates the margin, and adding padding on top of it
 * would narrow the content twice for the same screen.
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
        "mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16",
        className,
      )}
    >
      {children}
    </div>
  );
}
