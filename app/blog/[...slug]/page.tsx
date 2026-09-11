import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ChevronRight, Clock, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PostCard } from "@/components/ui/PostCard";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { blogPage, blogPosts, getPost, type BlogBlock } from "@/lib/blog";

// A catch-all rather than [slug]: the imported posts keep the live site's own
// paths, and some of those are nested — /blog/marketing/how-to-increase-google-reviews.
export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug.split("/") }));
}

// Every article is in `blogPosts`, so anything else is a typo or a dead link.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug.join("/"));
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: new Date(post.date).toISOString(),
      images: [post.cover],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const post = getPost(slug.join("/"));
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* Article header */}
      <section className="relative overflow-hidden bg-ink-950 pt-[72px] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[880px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.55), rgba(33,150,243,0.25) 45%, transparent 70%)",
          }}
        />

        <Container className="relative">
          <div className="mx-auto max-w-3xl py-14 text-center sm:py-16">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center justify-center gap-1 text-[12px] text-white/40">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="size-3 shrink-0" />
                  <Link href="/blog" className="transition-colors hover:text-white">
                    Blog
                  </Link>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="size-3 shrink-0" />
                  <span className="text-white/70">{post.tag}</span>
                </li>
              </ol>
            </nav>

            <p className="mt-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-magenta">
              {post.tag}
            </p>

            <h1 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[40px]">
              {post.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/60">
              {post.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2">
                <span className="bg-brand-gradient grid size-9 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white">
                  {post.author.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="text-left">
                  <span className="block text-[13px] font-bold text-white">
                    {post.author.name}
                  </span>
                  <span className="block text-[11px] text-white/45">{post.author.role}</span>
                </span>
              </span>
              <span className="flex items-center gap-1.5 text-[12px] text-white/55">
                <CalendarDays className="size-3.5 text-brand-magenta" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5 text-[12px] text-white/55">
                <Clock className="size-3.5 text-brand-magenta" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Cover. Pulled below the header's baseline so it bridges the dark
              band and the article, the way the page heroes bridge theirs. */}
          <div className="glow-violet relative mx-auto -mb-20 aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 sm:-mb-24">
            <Image
              src={post.cover}
              alt=""
              aria-hidden
              fill
              priority
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
            />
          </div>
        </Container>

        <div aria-hidden className="h-20 sm:h-24" />
      </section>

      {/* Body */}
      <article className="bg-mist-50 pb-16 pt-24 sm:pb-20 sm:pt-28">
        <Container>
          {/* text-left because the global rule centres everything inside <main>
              below lg, which is right for a hero and wrong for prose. */}
          <div className="mx-auto max-w-3xl text-left">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-brand-gradient-soft px-6 py-7 text-center sm:flex-row sm:justify-between sm:text-left">
              <p className="text-[14px] font-semibold text-slate-heading">
                Got a project this applies to? Tell us about it.
              </p>
              <Button href="/contact" size="sm" arrow className="shrink-0">
                Talk to our experts
              </Button>
            </div>

            <p className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-violet hover:underline"
              >
                <ArrowLeft className="size-4" />
                All articles
              </Link>
            </p>
          </div>
        </Container>
      </article>

      {/* Related */}
      <section className="bg-ink-950 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={blogPage.relatedLabel}
            title="More from the"
            gradient="studio"
            dark
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i, 5) * 0.07}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <UrgentBanner padTop="pt-16" />
    </>
  );
}

/** One block of article body. The type scale lives here, once, for every post. */
function Block({ block }: { block: BlogBlock }) {
  switch (block.kind) {
    case "h":
      return (
        <h2 className="mt-10 text-[22px] font-extrabold leading-snug tracking-[-0.01em] text-slate-heading sm:text-[24px]">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-slate-body">
              <span
                aria-hidden
                className="bg-brand-gradient mt-2.5 size-1.5 shrink-0 rounded-full"
              />
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-9 rounded-2xl border-l-[3px] border-brand-violet bg-white p-6 shadow-[0_1px_2px_rgba(16,16,48,0.04),0_8px_24px_-12px_rgba(16,16,48,0.1)]">
          <Quote className="size-5 fill-rose-400 text-rose-400" />
          <p className="mt-3 text-[16px] font-semibold leading-relaxed text-slate-heading">
            {block.text}
          </p>
        </blockquote>
      );
    default:
      return <p className="mt-5 text-[15px] leading-[1.75] text-slate-body">{block.text}</p>;
  }
}
