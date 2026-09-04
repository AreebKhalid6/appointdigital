import { Container } from "@/components/ui/Container";
import { trustBar } from "@/lib/site";

export function TrustBar() {
  return (
    <section className="relative z-10 -mt-8 pb-4">
      <Container>
        <div className="rounded-3xl bg-white px-6 py-7 shadow-[0_20px_60px_-30px_rgba(16,16,48,0.35)]">
          <p className="text-center text-[12px] font-medium text-slate-body/70">
            {trustBar.title}
          </p>
          <div
            className="no-scrollbar mt-5 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div className="flex w-max animate-marquee items-center gap-14 sm:gap-20">
              {[...trustBar.logos, ...trustBar.logos].map((logo, i) => (
                <span
                  key={`${logo}-${i}`}
                  className="whitespace-nowrap text-[18px] font-bold tracking-tight text-slate-heading/35 transition-colors hover:text-slate-heading/70 sm:text-xl"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
