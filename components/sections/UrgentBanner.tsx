import { Phone, PhoneCall } from "lucide-react";
import { CtaShell } from "@/components/ui/CtaShell";
import { Button } from "@/components/ui/Button";
import { urgentBanner } from "@/lib/pages";
import { PhoneLink } from "@/components/ui/Phone";

/**
 * The closing band on every inner page: call now, or ask us to call you.
 *
 * The default top padding is deliberately tiny — it is designed to sit tight
 * under a light section. After a dark band that 16px strip reads as a seam
 * between two dark blocks, so those pages pass `padTop` to open it up. It
 * replaces the class rather than adding to it: `cn` concatenates, so two
 * padding utilities would leave the winner to Tailwind's output order.
 */
export function UrgentBanner({ padTop = "pt-4" }: { padTop?: string }) {
  return (
    <CtaShell padTop={padTop}>
      <div className="mx-auto max-w-2xl text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-white/25 bg-white/15 text-white">
              <PhoneCall className="size-5" />
            </span>

            <h2 className="mt-5 text-[26px] font-extrabold leading-tight text-white sm:text-[34px]">
              {urgentBanner.title}{" "}
              <span className="text-white/70">{urgentBanner.titleGradient}</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-white/75">
              {urgentBanner.body}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <PhoneLink className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-bold text-brand-violet transition-transform hover:-translate-y-0.5">
                {(phone) => (
                  <>
                    <Phone className="size-4" />
                    {urgentBanner.callLabel} {phone.number}
                  </>
                )}
              </PhoneLink>
              <Button href={urgentBanner.callbackHref} size="lg" variant="outline-dark">
                {urgentBanner.callbackLabel}
              </Button>
            </div>
      </div>
    </CtaShell>
  );
}
