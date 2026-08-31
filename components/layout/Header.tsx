"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { footer, nav } from "@/lib/site";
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

  // Lock body scroll while the drawer is open, and let Escape close it.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // The accordion is shared with the desktop hover menu, so a group left open
  // in one shouldn't be sitting open the next time the other is used.
  const closeDrawer = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "relative z-10 transition-all duration-300",
          scrolled || mobileOpen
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

              {/*
                The bars morph into a cross rather than swapping icons, so the
                button reads as one control in both states.
              */}
              <button
                type="button"
                onClick={() => (mobileOpen ? closeDrawer() : setMobileOpen(true))}
                className="relative grid size-11 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white backdrop-blur transition-colors hover:border-white/30 lg:hidden"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                <AnimatePresence initial={false} mode="wait">
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="size-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu className="size-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </Container>
      </div>

      <MobileDrawer
        open={mobileOpen}
        openGroup={openGroup}
        setOpenGroup={setOpenGroup}
        onClose={closeDrawer}
      />
    </header>
  );
}

// Each row waits on the one above it, so the list resolves top-down instead of
// the whole panel appearing at once.
const ROW: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.12 + i * 0.045, duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  }),
};

function MobileDrawer({
  open,
  openGroup,
  setOpenGroup,
  onClose,
}: {
  open: boolean;
  openGroup: string | null;
  setOpenGroup: (v: string | null) => void;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Scrim. Tapping anywhere off the panel closes it. */}
          <motion.button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="fixed inset-0 z-0 cursor-default bg-ink-950/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.div
            id="mobile-menu"
            className="fixed inset-y-0 right-0 z-10 flex w-[86%] max-w-sm flex-col overflow-hidden border-l border-white/10 bg-ink-950/95 backdrop-blur-2xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            {/* Same violet bloom the hero uses, so the panel belongs to the page. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-50 blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.6), rgba(217,70,239,0.25) 55%, transparent 72%)",
              }}
            />

            <div className="relative flex h-[72px] shrink-0 items-center justify-between px-6">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid size-9 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition-colors hover:text-white"
              >
                <X className="size-4.5" />
              </button>
            </div>

            <nav className="no-scrollbar relative flex-1 overflow-y-auto px-6 pb-6">
              <ul>
                {nav.map((item, i) => {
                  const children = "children" in item ? item.children : undefined;
                  const expanded = openGroup === item.label;
                  return (
                    <motion.li
                      key={item.label}
                      custom={i}
                      variants={ROW}
                      initial="hidden"
                      animate="show"
                      className="border-b border-white/[0.07] last:border-0"
                    >
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "group flex flex-1 items-center gap-3 py-4 text-[17px] font-semibold tracking-[-0.01em] transition-colors",
                            item.label === "Home"
                              ? "text-gradient"
                              : "text-white/85 hover:text-white",
                          )}
                        >
                          {/* Index rail — gives the list a rhythm the old one lacked. */}
                          <span className="w-6 shrink-0 text-[10px] font-bold tabular-nums text-white/25">
                            0{i + 1}
                          </span>
                          {item.label}
                          <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-60" />
                        </Link>

                        {children && (
                          <button
                            type="button"
                            onClick={() => setOpenGroup(expanded ? null : item.label)}
                            className={cn(
                              "grid size-8 shrink-0 place-items-center rounded-lg border transition-colors",
                              expanded
                                ? "border-transparent bg-brand-gradient text-white"
                                : "border-white/12 text-white/50",
                            )}
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={expanded}
                          >
                            <ChevronDown
                              className={cn(
                                "size-4 transition-transform duration-300",
                                expanded && "rotate-180",
                              )}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {children && expanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            {/* The rule lines the children up under the label. */}
                            <div className="ml-6 border-l border-white/10 pb-3 pl-4">
                              {children.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={onClose}
                                    className="block py-2 text-[13.5px] text-white/50 transition-colors hover:text-brand-magenta"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </div>
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                custom={nav.length}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="mt-7 space-y-3"
              >
                <Button href="/contact" arrow className="w-full" onClick={onClose}>
                  Get A Free Quote
                </Button>

                <a
                  href={`tel:${footer.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-violet/25 text-brand-magenta">
                    <Phone className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-white/40">
                      Talk to us
                    </span>
                    <span className="block truncate text-[13.5px] font-semibold text-white">
                      {footer.phone}
                    </span>
                  </span>
                </a>
              </motion.div>

              <motion.div
                custom={nav.length + 1}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="mt-7 border-t border-white/[0.07] pt-5"
              >
                {/* Five 36px icons plus the region line don't fit on one row at
                    this panel width, so they stack rather than crowd. */}
                <div className="flex gap-2">
                  {footer.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="grid size-9 place-items-center rounded-xl border border-white/10 text-white/55 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <Icon name={s.icon} className="size-4" />
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-[10.5px] text-white/30">
                  {footer.regions.join(" · ")} &nbsp;·&nbsp; {footer.copyright}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
