import { cn } from "@/lib/utils";

/**
 * The eyebrow + two-tone headline pattern repeated in every section
 * of the design (gradient word always closes the line).
 */
export function SectionHeading({
  eyebrow,
  title,
  gradient,
  body,
  dark = false,
  center = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  gradient?: string;
  body?: string;
  dark?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(center && "text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand-violet">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[38px]",
          dark ? "text-white" : "text-slate-heading",
        )}
      >
        {title}
        {gradient && <span className="text-gradient"> {gradient}</span>}
      </h2>
      {body && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-[15px] leading-relaxed",
            center && "mx-auto",
            dark ? "text-white/60" : "text-slate-body",
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
}
