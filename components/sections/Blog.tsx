import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { blog } from "@/lib/site";
import { postsByDate } from "@/lib/blog";

export function Blog() {
  return (
    <section id="blog" className="bg-mist-50 pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand-violet">
              {blog.eyebrow}
            </p>
            <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-slate-heading sm:text-[34px]">
              {blog.title} <span className="text-gradient">{blog.titleGradient}</span>
            </h2>
            <p className="mt-2.5 text-[13px] text-brand-magenta">{blog.subtitle}</p>
          </div>
          <Link
            href={blog.cta.href}
            className="inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-brand-violet transition-colors hover:text-brand-purple lg:justify-start"
          >
            {blog.cta.label}
            <ArrowRight className="size-3.5" strokeWidth={2.5} />
          </Link>
        </div>

        {/* One row of the four newest. The home page is a trailer for the
            blog, not the blog — the whole archive is a click away above. */}
        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {postsByDate.slice(0, 4).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <article className="group h-full">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-900">
                    <Image
                      src={post.cover}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className="bg-brand-gradient absolute left-3 top-3 grid size-12 place-items-center rounded-xl text-white shadow-lg">
                      <span className="text-center leading-none">
                        <span className="block text-[15px] font-extrabold">{post.day}</span>
                        <span className="block text-[10px] font-medium opacity-90">
                          {post.month}
                        </span>
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-4 text-[14px] font-bold leading-snug text-slate-heading transition-colors group-hover:text-brand-violet">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-2.5 flex items-center justify-center gap-2 text-[12px] lg:justify-start">
                  <span className="font-semibold text-brand-violet">{post.tag}</span>
                  <span className="text-mist-300">•</span>
                  <span className="text-slate-body">{post.readTime}</span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
