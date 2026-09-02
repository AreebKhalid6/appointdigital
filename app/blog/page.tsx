import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/ui/PostCard";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { blogPage, postsByDate, type BlogPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Design, development, ecommerce and search notes from the Appoint Digital studio — what we have learned building sites that have to earn their keep.",
};

export default function BlogIndexPage() {
  const [featured, ...rest] = postsByDate;

  return (
    <>
      <PageHero
        eyebrow={blogPage.eyebrow}
        title={blogPage.title}
        titleGradient={blogPage.titleGradient}
        body={blogPage.body}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        primaryCta={{ label: "Talk to our experts", href: "/contact" }}
      />

      {/* Lead article. Given the whole width rather than dropped into the grid,
          so the newest piece reads as the reason to be on the page. */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="card-light group grid overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(16,16,48,0.4)] lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink-900 lg:aspect-auto lg:min-h-[22rem]">
                <Image
                  src={featured.cover}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col justify-center p-7 text-left sm:p-9">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="bg-brand-gradient rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {blogPage.featuredLabel}
                  </span>
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-[10.5px] font-bold text-brand-violet">
                    {featured.tag}
                  </span>
                </div>

                <h2 className="mt-5 text-[24px] font-extrabold leading-snug tracking-[-0.01em] text-slate-heading transition-colors group-hover:text-brand-violet sm:text-[28px]">
                  {featured.title}
                </h2>

                <p className="mt-3.5 text-[14px] leading-relaxed text-slate-body">
                  {featured.excerpt}
                </p>

                <Meta post={featured} className="mt-6" />

                <p className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-violet">
                  Read the article
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Everything else */}
      <section className="bg-ink-950 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={blogPage.moreLabel}
            title="Everything else from the"
            gradient="studio"
            body={blogPage.moreBody}
            dark
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={Math.min(i, 5) * 0.07}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <UrgentBanner padTop="pt-16" />
    </>
  );
}

/** Author, date and read time — the same row on the card and the article. */
function Meta({ post, className = "" }: { post: BlogPost; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      <span className="flex items-center gap-2">
        <span className="bg-brand-gradient grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white">
          {post.author.name
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("")}
        </span>
        <span className="text-[12px] font-semibold text-slate-heading">{post.author.name}</span>
      </span>
      <span className="flex items-center gap-1.5 text-[11.5px] text-slate-body">
        <CalendarDays className="size-3.5 text-brand-violet" />
        {post.date}
      </span>
      <span className="flex items-center gap-1.5 text-[11.5px] text-slate-body">
        <Clock className="size-3.5 text-brand-violet" />
        {post.readTime}
      </span>
    </div>
  );
}
