import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { footer } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink-950 pt-16 text-white/60 sm:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)_1.5fr] lg:gap-8">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed">{footer.blurb}</p>
            <div className="mt-6 flex justify-center gap-2.5 lg:justify-start">
              {footer.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-full bg-white/8 text-white/70 transition-colors hover:bg-brand-violet hover:text-white"
                >
                  <Icon name={s.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-bold text-white">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] leading-snug transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="mb-3 text-lg font-bold text-white">
              {footer.newsletter.title}
            </h3>
            <p className="mb-5 text-[13px] leading-relaxed">{footer.newsletter.body}</p>
            <form className="flex items-center rounded-full bg-white p-1.5 pl-5">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder={footer.newsletter.placeholder}
                className="min-w-0 flex-1 bg-transparent text-[13px] text-slate-heading outline-none placeholder:text-slate-body/60"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-brand-gradient grid size-9 shrink-0 place-items-center rounded-full text-white transition-transform hover:scale-105"
              >
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/8 py-7 text-[12.5px] md:flex-row md:justify-between">
          <p>{footer.copyright}</p>
          <p className="flex items-center justify-center gap-2.5 lg:justify-start">
            {footer.regions.map((r, i) => (
              <span key={r} className="flex items-center gap-2.5">
                {i > 0 && <span className="text-white/20">|</span>}
                {r}
              </span>
            ))}
          </p>
          <a
            href={`tel:${footer.phone.replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-2 transition-colors hover:text-white lg:justify-start"
          >
            <Phone className="size-3.5" />
            {footer.phone}
          </a>
        </div>
      </Container>
    </footer>
  );
}
