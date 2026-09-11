"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { footer } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The footer sign-up.
 *
 * Split out of the footer as its own client component: the form had no submit
 * handler at all, so pressing the arrow did a native GET and reloaded whatever
 * page you were on with the address bar full of query string — it read as a
 * button that broke the site. It now lands on /thank-you like every other form
 * on the site.
 */
export function NewsletterForm({ className }: { className?: string }) {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your mailing list provider.
    await new Promise((r) => setTimeout(r, 500));
    router.push("/thank-you?from=newsletter");
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "flex items-center rounded-full border border-mist-200 bg-mist-50 p-1.5 pl-4 transition-colors focus-within:border-brand-violet",
        className,
      )}
    >
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={footer.newsletter.placeholder}
        className="min-w-0 flex-1 bg-transparent text-[13px] text-slate-heading outline-none placeholder:text-slate-body/55"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        aria-label="Subscribe"
        className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-950 text-white transition-colors hover:bg-brand-violet disabled:opacity-70"
      >
        {state === "sending" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ArrowRight className="size-4" />
        )}
      </button>
    </form>
  );
}
