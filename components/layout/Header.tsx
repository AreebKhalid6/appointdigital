"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, ChevronDown, Globe, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { footer, nav } from "@/lib/site";
import { contactDetails } from "@/lib/pages";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  /**
   * The bar steps aside while you are reading and comes straight back the
   * moment you scroll up — you never have to travel to the top of a long page
   * to reach the nav. The line along its base reports how far through the page
   * you are.
   */
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 12);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      // The 8px deadband stops a trackpad's jitter from flickering the bar,
      // and it never hides while it is near the top or holding a menu open.
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 220);
        last = y;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock body scroll while the menu is open, and let Escape close it.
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

  // The accordion state is shared with the desktop hover menu, so a group left
  // open in one shouldn't be sitting open the next time the other is used.
  const closeMenu = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out",
        hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0",
      )}
    >
      {/*
        backdrop-filter lives on this element and not on <header>, because there
        it would make the header the containing block for the overlay's fixed
        positioning and trap the whole mobile menu inside these 72px.
      */}
      {/*
        Light, against the dark heroes it sits over — the treatment the
        reference site the client picked uses, and the one thing that stops a
        dark bar on a dark hero reading as part of the hero rather than as
        chrome.

        backdrop-filter lives on this element and not on <header>, because there
        it would make the header the containing block for the overlay's fixed
        positioning and trap the whole mobile menu inside these 72px.
      */}
      {/*
        A hairline of the brand ramp along the very top edge of the page. It is
        the one thing on the bar that is there for its own sake — a header that
        is only a container for links has nothing of the brand in it at all.
      */}
      <span aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 z-30 h-[3px]" />

      <div
        className={cn(
          "relative z-20 transition-colors duration-300",
          mobileOpen
            ? "bg-ink-950"
            : scrolled
              ? "border-b border-mist-200 bg-white/92 backdrop-blur-xl"
              : "border-b border-white/10 bg-white/[0.06] backdrop-blur-md",
        )}
      >
        <UtilityStrip collapsed={scrolled || mobileOpen} />

        <Container>
          <div className="flex h-[72px] items-center justify-between gap-4">
            <HeaderLogo dark={!mobileOpen && scrolled} />

            <DesktopNav
              openGroup={openGroup}
              setOpenGroup={setOpenGroup}
              onLight={!mobileOpen && scrolled}
            />

            <div className="flex items-center gap-2 sm:gap-3">
              {/*
                Below lg the menu carries its own "Start Your Project" CTA, so a
                second quote button in the bar is the same ask twice. The
                wrapper owns the breakpoint because Button hard-codes
                `inline-flex`, and a `hidden` handed to it through className
                loses to that in the cascade instead of overriding it.
              */}
              <div className="hidden lg:block">
                <Button href="/contact" size="sm" arrow>
                  Get a free quote
                </Button>
              </div>
              <MenuToggle
                open={mobileOpen}
                onClick={() => (mobileOpen ? closeMenu() : setMobileOpen(true))}
                onLight={!mobileOpen && scrolled}
              />
            </div>
          </div>
        </Container>

        {/*
          How far through the page you are, on the bar's own bottom edge. It
          scales rather than animating `width`, so it runs on the compositor and
          costs nothing on a scroll.
        */}
        <span
          aria-hidden
          className="bg-brand-gradient absolute inset-x-0 bottom-0 h-[2px] origin-left transition-opacity duration-300"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
        />
      </div>

      <MobileMenu
        open={mobileOpen}
        openGroup={openGroup}
        setOpenGroup={setOpenGroup}
        onClose={closeMenu}
      />
    </header>
  );
}

/**
 * The utility strip, above the nav.
 *
 * Where the contact details live, so the bar underneath can be just the logo,
 * the sections and the ask. It collapses to nothing on scroll — an address is
 * worth having at the top of a page and worth nothing halfway down it.
 */
function UtilityStrip({ collapsed }: { collapsed: boolean }) {
  const open = useOfficeOpen();
  const hq = contactDetails.offices[0];

  return (
    <div
      className={cn(
        "hidden overflow-hidden border-b border-white/10 transition-all duration-500 lg:block",
        collapsed ? "max-h-0 opacity-0" : "max-h-14 opacity-100",
      )}
    >
      <Container>
        <div className="flex h-11 items-center justify-between gap-6 text-[12px] text-white/55">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="size-3.5 shrink-0 text-brand-violet" />
              {hq.lines[hq.lines.length - 1]}
            </span>

            <a
              href={`mailto:${contactDetails.email}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="size-3.5 shrink-0 text-brand-violet" />
              {contactDetails.email}
            </a>

            {/*
              The number, and whether ringing it reaches a person. A header
              number that never says whether the line is staffed is one people
              ring at 11pm and give up on.
            */}
            <a
              href={contactDetails.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <span aria-hidden className="relative grid size-2 place-items-center">
                {open && (
                  <span className="absolute size-2 animate-ping rounded-full bg-emerald-400/70" />
                )}
                <span
                  className={cn(
                    "relative size-2 rounded-full",
                    open === null ? "bg-white/30" : open ? "bg-emerald-400" : "bg-amber-400",
                  )}
                />
              </span>
              {contactDetails.phone}
              <span className="text-white/35">
                {open === null ? "" : open ? "· Open now" : "· Leave a message"}
              </span>
            </a>
          </div>

          {/*
            The brand pill from the reference, but carrying the offices rather
            than links. Its links there were About, Support and FAQs — all three
            of which sit in the nav one row below, so the header was offering
            the same destinations twice, a centimetre apart.
          */}
          <div className="bg-brand-gradient flex items-center gap-3 rounded-full px-5 py-1.5 text-[12px] font-semibold text-white">
            <Globe className="size-3.5 shrink-0 opacity-80" />
            {footer.regions.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="text-white/40">·</span>}
                {r}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

/**
 * Whether the Croydon office is open right now.
 *
 * The header's one idea: rather than listing links and a number, it says
 * whether ringing that number will actually reach a person. Mon–Fri, 9am–6pm
 * London — the hours the contact page already advertises.
 *
 * It resolves after mount rather than during render. The server has no idea
 * what time it is where the visitor is, and rendering a clock-dependent value
 * on both sides is how you get a hydration mismatch.
 */
function useOfficeOpen() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const london = new Date(
        now.toLocaleString("en-US", { timeZone: "Europe/London" }),
      );
      const day = london.getDay();
      const hour = london.getHours();
      setOpen(day >= 1 && day <= 5 && hour >= 9 && hour < 18);
    };
    check();
    // Re-checked on the minute so the badge cannot sit stale on a long visit.
    const id = window.setInterval(check, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return open;
}

/**
 * The lockup, in both tones.
 *
 * The supplied logo cannot go on a light bar: its "APPOINT DIGITAL" wordmark is
 * white and vanishes. On light it uses the extracted mark and sets the words in
 * type — the same lockup the footer already draws for the same reason.
 */
function HeaderLogo({ dark }: { dark: boolean }) {
  if (!dark) return <Logo />;

  return (
    <Link href="/" aria-label="Appoint Digital — home" className="flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-ink-950">
        <Image
          src="/images/logo-mark.png"
          alt=""
          aria-hidden
          width={552}
          height={336}
          className="h-[15px] w-auto object-contain"
        />
      </span>
      <span className="text-[16px] font-extrabold tracking-[-0.01em] text-slate-heading">
        Appoint Digital
      </span>
    </Link>
  );
}

/**
 * Which nav item the current URL belongs to.
 *
 * Both navs used to hardcode this to "Home", so Home sat underlined on every
 * page of the site. `/` has to match exactly or it would claim every route;
 * everything else also owns its children, so a service page keeps Services lit.
 */
function useIsCurrent() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The wide nav. Items are pills with a single highlight that slides between
 * them, and a group opens a panel of icon tiles built from the same nav data
 * the mobile menu draws — so a service looks the same wherever it appears.
 *
 * The row sits in a track of its own. Eight loose text links floating over a
 * hero read as unstyled — the moment they have an edge around them the sliding
 * highlight has something to slide *in*, and the header reads as three
 * deliberate groups rather than a logo with words after it.
 */
function DesktopNav({
  openGroup,
  setOpenGroup,
  onLight = false,
}: {
  openGroup: string | null;
  setOpenGroup: (v: string | null) => void;
  /** The bar has gone light, so the track and its labels invert. */
  onLight?: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const isCurrent = useIsCurrent();

  return (
    <nav
      className={cn(
        "hidden items-stretch gap-1 border-x px-5 lg:flex",
        onLight ? "border-mist-200" : "border-white/10",
      )}
      onMouseLeave={() => {
        setHovered(null);
        setOpenGroup(null);
      }}
    >
      {nav.map((item) => {
        const children = "children" in item ? item.children : undefined;
        const active = isCurrent(item.href);
        const open = openGroup === item.label;

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => {
              setHovered(item.label);
              // Entering an item with no children also dismisses whichever
              // panel was open, so one can't linger under a different label.
              setOpenGroup(children ? item.label : null);
            }}
            onFocus={() => children && setOpenGroup(item.label)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setOpenGroup(null);
              }
            }}
          >
            {/*
              One rule that travels along the base of the row, rather than a
              pill behind each label. The pill was the thing making every
              version of this header look like the last one.
            */}
            {hovered === item.label && (
              <motion.span
                layoutId="navHover"
                aria-hidden
                className="bg-brand-gradient absolute inset-x-3 bottom-0 h-[2px] rounded-full"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}

            <Link
              href={item.href}
              className={cn(
                "relative flex h-full items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors",
                onLight
                  ? active || hovered === item.label
                    ? "text-slate-heading"
                    : "text-slate-body"
                  : active || hovered === item.label
                    ? "text-white"
                    : "text-white/70",
              )}
            >
              {item.label}
              {children && (
                <ChevronDown
                  className={cn(
                    "size-3.5 opacity-60 transition-transform duration-300",
                    open && "rotate-180",
                  )}
                />
              )}
              {active && hovered !== item.label && (
                <span
                  aria-hidden
                  className="bg-brand-gradient absolute inset-x-3 bottom-0 h-[2px] rounded-full"
                />
              )}
            </Link>

            <AnimatePresence>
              {children && open && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  // The padding, not a margin, keeps the pointer inside the
                  // hover region while it crosses from the label to the panel.
                  className="absolute left-1/2 top-full w-[33rem] -translate-x-1/2 pt-4"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-2xl">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-50 blur-[70px]"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(124,58,237,0.8), transparent 70%)",
                      }}
                    />

                    <ul className="relative grid grid-cols-2 gap-1">
                      {children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            className="group/i flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-white/[0.06]"
                          >
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-violet/20 text-brand-magenta transition-colors group-hover/i:bg-brand-violet/40">
                              <Icon name={child.icon} className="size-4" strokeWidth={1.9} />
                            </span>
                            <span className="text-[13px] font-medium leading-tight text-white/75 transition-colors group-hover/i:text-white">
                              {child.label}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-2 flex items-center justify-between rounded-2xl bg-white/[0.03] px-4 py-3">
                      <span className="text-[12px] text-white/45">
                        Not sure which one you need?
                      </span>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-magenta transition-colors hover:text-white"
                      >
                        View all {item.label}
                        <ArrowUpRight className="size-3.5" strokeWidth={2.5} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

/**
 * Two rules that cross into an X. Drawn rather than swapped between two icons
 * so the shape moves continuously and the control reads as one object.
 */
function MenuToggle({
  open,
  onClick,
  onLight = false,
}: {
  open: boolean;
  onClick: () => void;
  onLight?: boolean;
}) {
  const bar = cn("absolute h-[1.5px] rounded-full", onLight ? "bg-slate-heading" : "bg-white");
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className={cn(
        "relative grid size-11 place-items-center rounded-full border backdrop-blur transition-colors lg:hidden",
        onLight
          ? "border-mist-200 bg-white hover:border-brand-violet"
          : "border-white/15 bg-white/5 hover:border-white/35",
      )}
    >
      <motion.span
        className={bar}
        animate={{ y: open ? 0 : -4, rotate: open ? 45 : 0, width: 18 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className={bar}
        animate={{ y: open ? 0 : 4, rotate: open ? -45 : 0, width: open ? 18 : 12 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      />
    </button>
  );
}

// The panel opens as a circle growing out of the toggle — 88% across, level
// with the middle of the 72px bar — rather than sliding in from an edge.
const REVEAL_FROM = "circle(0% at 88% 36px)";
const REVEAL_TO = "circle(150% at 88% 36px)";

// Rows resolve top-down instead of the whole list arriving at once.
const ROW: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.16 + i * 0.05, duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  }),
};

function MobileMenu({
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
  const isCurrent = useIsCurrent();
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { clipPath: REVEAL_FROM },
        animate: { clipPath: REVEAL_TO },
        exit: { clipPath: REVEAL_FROM },
      };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-10 overflow-hidden bg-ink-950 lg:hidden"
          {...reveal}
          transition={{ duration: 0.55, ease: [0.83, 0, 0.17, 1] }}
        >
          {/* The hero's own violet/magenta bloom, so the panel belongs to it. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-16 size-80 rounded-full opacity-60 blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(124,58,237,0.75), rgba(217,70,239,0.3) 55%, transparent 72%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-20 size-72 rounded-full opacity-50 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(33,150,243,0.6), rgba(124,58,237,0.25) 55%, transparent 72%)",
            }}
          />

          <div className="no-scrollbar relative flex h-full flex-col overflow-y-auto pb-8 pt-[72px]">
            <Container>
              <motion.p
                custom={0}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="flex items-center justify-center gap-2 pb-3 pt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35"
              >
                <Sparkles className="size-3 text-brand-magenta" />
                Menu
              </motion.p>

              <ul>
                {nav.map((item, i) => {
                  const children = "children" in item ? item.children : undefined;
                  const expanded = openGroup === item.label;
                  return (
                    <motion.li
                      key={item.label}
                      custom={i + 1}
                      variants={ROW}
                      initial="hidden"
                      animate="show"
                      className="border-b border-white/[0.06] last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="group flex flex-1 items-center gap-3.5 py-3.5 text-left"
                        >
                          <span
                            className={cn(
                              "grid size-10 shrink-0 place-items-center rounded-2xl border transition-colors",
                              isCurrent(item.href)
                                ? "border-transparent bg-brand-gradient text-white"
                                : "border-white/10 bg-white/[0.04] text-brand-magenta group-hover:border-white/25",
                            )}
                          >
                            <Icon name={item.icon} className="size-[18px]" strokeWidth={1.9} />
                          </span>

                          <span className="flex-1 text-[18px] font-semibold tracking-[-0.01em] text-white/90 group-hover:text-white">
                            {item.label}
                          </span>

                          {!children && (
                            <ArrowUpRight className="size-4 shrink-0 text-white/25 transition-colors group-hover:text-white/70" />
                          )}
                        </Link>

                        {children && (
                          <button
                            type="button"
                            onClick={() => setOpenGroup(expanded ? null : item.label)}
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={expanded}
                            className={cn(
                              "grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
                              expanded
                                ? "border-transparent bg-white text-ink-950"
                                : "border-white/12 text-white/45",
                            )}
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

                      {/* Children read as a tile grid rather than an indented list. */}
                      <AnimatePresence initial={false}>
                        {children && expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="grid grid-cols-2 gap-2 pb-4 pt-0.5">
                              {children.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={onClose}
                                    className="flex h-full items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-2.5 text-left transition-colors hover:border-brand-violet/50 hover:bg-white/[0.06]"
                                  >
                                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-violet/25 text-brand-magenta">
                                      <Icon name={child.icon} className="size-3.5" />
                                    </span>
                                    <span className="text-[12px] font-medium leading-tight text-white/70">
                                      {child.label}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                custom={nav.length + 1}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="mt-7 grid gap-2.5"
              >
                <Button href="/contact" arrow className="w-full" onClick={onClose}>
                  Start Your Project
                </Button>

                <a
                  href={`tel:${footer.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition-colors hover:border-white/25"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-violet/25 text-brand-magenta">
                    <Phone className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-white/40">
                      Talk to us
                    </span>
                    <span className="block truncate text-[14px] font-semibold text-white">
                      {footer.phone}
                    </span>
                  </span>
                </a>
              </motion.div>

              <motion.div
                custom={nav.length + 2}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="mt-7 border-t border-white/[0.06] pt-5"
              >
                <div className="flex justify-center gap-2">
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
                <p className="mt-4 text-center text-[11px] text-white/30">
                  {footer.regions.join(" · ")}
                </p>
              </motion.div>
            </Container>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
