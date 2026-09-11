import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { footer } from "@/lib/site";

/**
 * The dark half of the split dialogs — logo, a line of reassurance, the mascot
 * and the trust points. Below lg it collapses to a short banner above the form:
 * a full-height artwork column there would push the fields off a phone screen
 * before anyone sees them.
 */
export function ModalBrandPanel({
  title,
  body,
  points,
}: {
  title: string;
  body: string;
  points: readonly string[];
}) {
  return (
    <div className="relative overflow-hidden bg-ink-950 px-6 py-6 text-white lg:px-7 lg:py-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full opacity-70 blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.8), rgba(217,70,239,0.35) 55%, transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full opacity-60 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(33,150,243,0.65), rgba(124,58,237,0.3) 55%, transparent 72%)",
        }}
      />

      <div className="relative flex h-full flex-col">
        <Image
          src="/images/logo.png"
          alt="Appoint Digital"
          width={1774}
          height={887}
          className="h-7 w-auto object-contain lg:h-8"
        />

        <p className="mt-3.5 text-[15px] font-extrabold leading-snug lg:mt-7 lg:text-[20px]">
          {title}
        </p>
        <p className="mt-2 hidden text-[13px] leading-relaxed text-white/55 lg:block">{body}</p>

        <Image
          src="/images/mascot.png"
          alt=""
          aria-hidden
          width={445}
          height={407}
          sizes="15rem"
          className="mx-auto my-6 hidden w-[15rem] object-contain drop-shadow-2xl lg:block"
        />

        {/* A wrapping row on the banner, a stacked list in the column. */}
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 lg:mt-auto lg:flex-col lg:gap-1.5 lg:pt-5">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-1.5 text-[12px] text-white/70">
              <CheckCircle2 className="size-3.5 shrink-0 text-brand-magenta" />
              {p}
            </li>
          ))}
        </ul>

        <a
          href={`tel:${footer.phone.replace(/\s/g, "")}`}
          className="mt-4 hidden text-[12px] font-semibold text-white/45 transition-colors hover:text-white lg:block"
        >
          Prefer to talk now? {footer.phone}
        </a>
      </div>
    </div>
  );
}
