import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * What a visitor sees the moment a form is sent.
 *
 * The page itself is rendered per request — its wording follows `?from=` — and
 * the server can take seconds to answer. Without this the form sat there
 * saying "Sending…" until it did; with it, the router can move on the instant
 * the button is pressed and fill the page in when it arrives. It is the same
 * dark hero the page opens with, so the swap does not jump.
 */
export default function Loading() {
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-[72px] xl:pt-[112px] text-white">
      <Container className="relative">
        <div className="mx-auto max-w-2xl py-16 text-center sm:py-20">
          <span className="mx-auto grid size-16 place-items-center rounded-3xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
            <CheckCircle2 className="size-8" />
          </span>
          <h1 className="mt-6 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[42px]">
            Thank you
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/60">
            Your message is on its way to us.
          </p>
        </div>
      </Container>
    </section>
  );
}
