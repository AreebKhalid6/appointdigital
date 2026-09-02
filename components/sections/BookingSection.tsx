import { CalendarCheck, Clock, ShieldCheck, Video } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CalendlyEmbed } from "@/components/ui/CalendlyEmbed";
import { calendly } from "@/lib/site";
import { cn } from "@/lib/utils";

const perks = [
  { icon: Clock, label: "30 minutes" },
  { icon: Video, label: "Google Meet or phone" },
  { icon: ShieldCheck, label: "No obligation" },
  { icon: CalendarCheck, label: "Reschedule any time" },
];

/**
 * The booking calendar with its heading — the appointment block shared by
 * /thank-you and the contact page, so a visitor who has just sent a form and
 * one who arrived to book see exactly the same thing.
 */
export function BookingSection({
  id = "book",
  eyebrow = calendly.eyebrow,
  title = calendly.title,
  titleGradient = calendly.titleGradient,
  body = calendly.body,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  titleGradient?: string;
  body?: string;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 bg-mist-50 py-16 sm:py-20", className)}>
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          gradient={titleGradient}
          body={body}
          center
          className="mx-auto max-w-2xl"
        />

        <ul className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {perks.map(({ icon: I, label }) => (
            <li key={label} className="flex items-center gap-1.5 text-[12px] font-medium text-slate-body">
              <I className="size-3.5 text-brand-violet" />
              {label}
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-9 max-w-4xl">
          <CalendlyEmbed />
        </div>
      </Container>
    </section>
  );
}
