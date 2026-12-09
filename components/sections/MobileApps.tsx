import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { workPage } from "@/lib/pages";

/**
 * Shipped phone apps, shown on a phone.
 *
 * The gallery above crops everything to 4:3 and the live builds to 16:10,
 * which is right for a website shot and wrong for a handset — a 9:19.5 screen
 * put through either loses its header and its navigation, the two things that
 * show the app was designed rather than templated. So these get a bezel and
 * their own full height instead.
 *
 * White rather than mist: the hero, the stats and the live builds above are
 * all ink, and the industry grid below is mist, so this is the one band on the
 * page that can give the screens a clean ground to sit on.
 */
export function MobileApps() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={workPage.appsHeading.eyebrow}
          title={workPage.appsHeading.title}
          gradient={workPage.appsHeading.titleGradient}
          body={workPage.appsHeading.body}
          center
          className="mx-auto max-w-2xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {workPage.apps.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.08}>
              <article className="card-light flex h-full flex-col items-center gap-6 rounded-3xl p-6 text-center sm:flex-row sm:items-stretch sm:gap-7 sm:p-7 sm:text-left">
                {/*
                  The bezel is a padded ink shell with the screen inset inside
                  it, so the rounding reads as a device rather than as a photo
                  with rounded corners. `object-top` keeps the status bar and
                  the header pinned — if anything has to go, it goes off the
                  bottom, which is where the least happens on both screens.
                */}
                <div className="w-[168px] shrink-0 sm:w-[180px]">
                  <div className="relative aspect-[9/19.5] rounded-[1.85rem] bg-ink-950 p-[5px] shadow-[0_18px_44px_-18px_rgba(16,16,48,0.55)]">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.55rem]">
                      <Image
                        src={a.image}
                        alt={`${a.name} mobile app`}
                        fill
                        sizes="180px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[11px] font-bold text-brand-violet">
                      {a.industry}
                    </span>
                    <span className="rounded-full border border-mist-200 px-2.5 py-1 text-[11px] font-semibold text-slate-body">
                      {a.platform}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[18px] font-extrabold text-slate-heading">{a.name}</h3>

                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-body">{a.body}</p>

                  <ul className="mt-5 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                    {a.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-mist-50 px-2.5 py-1 text-[11px] font-semibold text-slate-body"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
