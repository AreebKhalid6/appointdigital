import { Phone, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactDetails, urgentBanner } from "@/lib/pages";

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
    <section className={`bg-mist-50 pb-16 sm:pb-24 ${padTop}`}>
      <Container>
        <div className="relative overflow-hidden rounded-[28px] bg-ink-950 px-6 py-10 text-center sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full opacity-60 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(124,58,237,0.8), rgba(217,70,239,0.3) 55%, transparent 72%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full opacity-50 blur-[120px]"
            style={{
              background:
                "radial-gradient(circle, rgba(33,150,243,0.7), rgba(124,58,237,0.25) 55%, transparent 72%)",
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand-magenta">
              <PhoneCall className="size-5" />
            </span>

            <h2 className="mt-5 text-[26px] font-extrabold leading-tight text-white sm:text-[34px]">
              {urgentBanner.title}{" "}
              <span className="text-gradient">{urgentBanner.titleGradient}</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-white/55">
              {urgentBanner.body}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={contactDetails.phoneHref}
                className="bg-brand-gradient inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-bold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.8)] transition-transform hover:-translate-y-0.5"
              >
                <Phone className="size-4" />
                {urgentBanner.callLabel} {contactDetails.phone}
              </a>
              <Button href={urgentBanner.callbackHref} size="lg" variant="outline-dark">
                {urgentBanner.callbackLabel}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
