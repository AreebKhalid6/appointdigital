"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => {
              const children = "children" in item ? item.children : undefined;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => children && setOpenGroup(item.label)}
                  onMouseLeave={() => setOpenGroup(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium transition-colors",
                      item.label === "Home"
                        ? "text-brand-magenta"
                        : "text-white/75 hover:text-white",
                    )}
                  >
                    {item.label}
                    {children && <ChevronDown className="size-3.5 opacity-70" />}
                  </Link>

                  {children && openGroup === item.label && (
                    <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4">
                      <ul className="card-dark overflow-hidden rounded-2xl p-2 shadow-2xl shadow-black/50">
                        {children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="block rounded-xl px-3.5 py-2.5 text-[13px] text-white/70 transition-colors hover:bg-white/8 hover:text-white"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button href="/contact" size="sm" arrow className="hidden sm:inline-flex">
              Get A Free Quote
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-xl border border-white/15 text-white lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-ink-950/98 backdrop-blur-xl lg:hidden">
          <Container>
            <ul className="max-h-[calc(100vh-72px)] overflow-y-auto py-4">
              {nav.map((item) => {
                const children = "children" in item ? item.children : undefined;
                return (
                  <li key={item.label} className="border-b border-white/5 last:border-0">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 py-3.5 text-sm font-medium text-white/85"
                      >
                        {item.label}
                      </Link>
                      {children && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenGroup(openGroup === item.label ? null : item.label)
                          }
                          className="p-3 text-white/50"
                          aria-label={`Toggle ${item.label} submenu`}
                        >
                          <ChevronDown
                            className={cn(
                              "size-4 transition-transform",
                              openGroup === item.label && "rotate-180",
                            )}
                          />
                        </button>
                      )}
                    </div>
                    {children && openGroup === item.label && (
                      <ul className="pb-3 pl-3">
                        {children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 text-[13px] text-white/55"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li className="pt-4">
                <Button href="/contact" arrow className="w-full">
                  Get A Free Quote
                </Button>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
