import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

/**
 * A post as a white card. Its own file rather than a helper inside the blog
 * index, because a Next.js page module may only export the handful of names
 * the router recognises — and because the article pages show the same card in
 * their "keep reading" row.
 */
export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-light group flex h-full flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.5)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
        <span className="bg-brand-gradient absolute left-3 top-3 grid size-12 place-items-center rounded-xl text-white shadow-lg">
          <span className="text-center leading-none">
            <span className="block text-[15px] font-extrabold">{post.day}</span>
            <span className="block text-[9px] font-medium opacity-90">{post.month}</span>
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-violet-100 px-2.5 py-1 text-[10.5px] font-bold text-brand-violet">
          {post.tag}
        </span>

        <h3 className="mt-3 text-[15.5px] font-bold leading-snug text-slate-heading transition-colors group-hover:text-brand-violet">
          {post.title}
        </h3>

        <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate-body">{post.excerpt}</p>

        <p className="mt-4 flex items-center gap-2 border-t border-mist-200 pt-3.5 text-[11.5px] text-slate-body">
          <Clock className="size-3.5 shrink-0 text-brand-violet" />
          {post.readTime}
          <span className="text-mist-300">•</span>
          {post.date}
        </p>
      </div>
    </Link>
  );
}
