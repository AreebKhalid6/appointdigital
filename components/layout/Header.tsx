"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, ChevronDown, Globe, Mail, MapPin, Phone, Sparkles, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { footer, nav } from "@/lib/site";
import { OfficeNumbers } from "./OfficeNumbers";
import { REGIONS, REGION_PHONE } from "@/lib/region";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  /** Tracks how far through the page you are, for the line along the bar's base. */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 12);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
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
  const officeOpen = useOfficeOpen();

  const closeMenu = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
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
      {/*
        A rounded bar inset from the edges rather than a full-width slab. It
        does not clip: the Services panel is positioned inside it, and an
        `overflow-hidden` here to round the progress line would cut the panel
        off at the bar's own base.
      */}
      <div className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            // Below lg there is no bar. The reference header the client picked
            // is two objects floating on the hero — a logo shell and a menu
            // pill — with nothing slab-like behind them, so every background,
            // border and blur here starts at lg. Nothing above lg changes.
            "relative z-20 mx-auto max-w-[1400px] rounded-[28px] border border-transparent transition-colors duration-300 lg:border-white/10",
            mobileOpen
              ? "lg:bg-ink-950"
              : scrolled
                ? "lg:bg-ink-950/80 lg:shadow-[0_18px_50px_-28px_rgba(0,0,0,0.9)] lg:backdrop-blur-xl"
                : "lg:bg-white/[0.06] lg:backdrop-blur-md",
          )}
        >
          <div className="px-2 lg:px-7">
          {/*
            All three offices, on a line of their own above the navigation.

            They were in the nav row first, and the measurements said no: the
            row is 1342px at its widest, the nav takes 656 and the quote button
            170, which leaves 326 for three numbers that need 476 between them —
            so the logo was being squeezed to nothing to make room. A strip is
            the honest fix. It only exists from `xl`, which is the width the
            numbers appeared at anyway; below that the menu lists all three.
          */}
          <div className="hidden items-center justify-between gap-6 border-b border-white/[0.07] py-2 xl:flex">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35">
              {officeOpen === null ? "Three offices, one team" : officeOpen ? "Open now — someone will pick up" : "Closed — leave a message and we will call back"}
            </p>
            <OfficeNumbers officeOpen={officeOpen} />
          </div>

          {/*
            Logo and nav sit together on the left, actions on the right. A nav
            centred between the two is the older template arrangement — reading
            starts at the left edge, so the sections belong next to the mark
            they belong to, not floating in the middle of the bar.
          */}
          <div className="flex h-[72px] items-center gap-10 lg:h-[88px]">
            {/*
              The mark gets the reference's own shell below lg — a bordered ink
              pill. Theirs is a 52px circle around a square glyph; ours is the
              same height and treatment stretched to hold a wordmark, which is
              the shape our logo actually is.
            */}
            <div className="flex h-[52px] items-center rounded-full border border-white/10 bg-ink-950/90 px-3.5 backdrop-blur lg:h-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
              <Logo />
            </div>

            <DesktopNav openGroup={openGroup} setOpenGroup={setOpenGroup} />

            <div className="ml-auto flex items-center gap-2 sm:gap-3">

              {/*
                Below lg the menu carries its own "Start Your Project" CTA, so a
                second quote button in the bar is the same ask twice. The
                wrapper owns the breakpoint because Button hard-codes
                `inline-flex`, and a `hidden` handed to it through className
                loses to that in the cascade instead of overriding it.
              */}
              <div className="hidden lg:block">
                <Button href="/contact" size="sm" arrow>
                  Schedule meeting
                </Button>
              </div>
              <MenuToggle
                open={mobileOpen}
                onClick={() => (mobileOpen ? closeMenu() : setMobileOpen(true))}
              />
            </div>
          </div>
          </div>

          {/*
            How far through the page you are, along the bar's base. It scales
            rather than animating `width`, so it runs on the compositor and
            costs nothing on a scroll. Inset from the corners so it never pokes
            out of the radius.
          */}
          <span
            aria-hidden
            className="bg-brand-gradient absolute inset-x-8 bottom-0 hidden h-[2px] origin-left rounded-full transition-opacity duration-300 lg:block"
            style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
          />

          {/*
            Inside the bar, not beside it: the card is positioned off this
            element's own top right corner, which is the only way it can line
            up with the pill at every width without hard-coding the page
            gutters twice.
          */}
          <MobileMenu
            open={mobileOpen}
            openGroup={openGroup}
            setOpenGroup={setOpenGroup}
            onClose={closeMenu}
          />
        </div>
      </div>

    </header>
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
}: {
  openGroup: string | null;
  setOpenGroup: (v: string | null) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const isCurrent = useIsCurrent();

  return (
    <nav
      className="hidden items-stretch gap-1 lg:flex"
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
                active || hovered === item.label ? "text-white" : "text-white/70",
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
 * The menu control, as a labelled pill rather than a bare icon.
 *
 * The reference puts the word "Menu" next to the rules and makes the whole
 * thing a 52px pill — the same height as the logo shell opposite it, so the
 * two read as a matched pair floating on the hero. When the panel is open the
 * pill is not redrawn somewhere else: it stays exactly here and the panel's
 * own header sits on top of it, which is what makes the card look like the
 * button grew rather than like a second thing appeared.
 */
function MenuToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  const bar = "absolute h-[1.5px] rounded-full bg-white";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className={cn(
        "flex h-[52px] items-center gap-2.5 rounded-full bg-white/[0.14] pl-4 pr-5 text-[14px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/[0.2] lg:hidden",
        open && "invisible",
      )}
    >
      <span className="relative grid size-[18px] place-items-center">
        <motion.span className={bar} animate={{ y: -4, width: 18 }} />
        <motion.span className={bar} animate={{ y: 4, width: 12 }} />
      </span>
      Menu
    </button>
  );
}

// Rows resolve top-down instead of the whole list arriving at once.
const ROW: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 + i * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] },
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

  // The card is the pill, grown. It starts squashed to roughly the pill's own
  // footprint and unfolds from the top right corner, which is why it reads as
  // the button opening rather than as a panel arriving from somewhere else.
  const grow = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scaleX: 0.66, scaleY: 0.22 },
        animate: { opacity: 1, scaleX: 1, scaleY: 1 },
        exit: { opacity: 0, scaleX: 0.66, scaleY: 0.22 },
      };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/*
            Click away to dismiss. Deliberately not a dimmer: the reference
            leaves the page behind the card at full brightness, and the card
            carries its own opaque ground instead.
          */}
          <motion.button
            type="button"
            aria-hidden
            tabIndex={-1}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 cursor-default lg:hidden"
          />

          <motion.div
            id="mobile-menu"
            {...grow}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[2px] w-[min(19rem,calc(100vw-1.75rem))] origin-top-right rounded-[28px] border border-white/10 bg-ink-950 p-2 shadow-[0_30px_80px_-28px_rgba(0,0,0,0.95)] lg:hidden"
          >
            {/*
              The pill, still in its place. The toggle underneath goes
              `invisible` rather than unmounting, so nothing shifts and this
              lands exactly on top of where the finger just was.
            */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-[52px] w-full items-center justify-end gap-2.5 rounded-full bg-white/[0.14] pl-4 pr-5 text-[14px] font-semibold text-white transition-colors hover:bg-white/[0.2]"
            >
              <X className="size-[18px]" />
              Close
            </button>

            <div className="no-scrollbar max-h-[calc(100dvh-9rem)] overflow-y-auto px-2 pb-2 pt-5">
              <motion.p
                custom={0}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="flex items-center gap-2 pb-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35"
              >
                <Sparkles className="size-3 text-brand-magenta" />
                Menu
              </motion.p>

              {/*
                No rules between the rows and no icon per row. The reference
                list is type and nothing else, and at this size the labels are
                already the largest thing on the screen — a divider under each
                one only chops the column up.
              */}
              <ul>
                {nav.map((item, i) => {
                  const children = "children" in item ? item.children : undefined;
                  const expanded = openGroup === item.label;
                  return (
                    <motion.li key={item.label} custom={i + 1} variants={ROW} initial="hidden" animate="show">
                      <div className="flex items-center gap-2">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "flex-1 py-[7px] text-[24px] font-medium leading-tight tracking-[-0.025em] transition-colors",
                            isCurrent(item.href) ? "text-white" : "text-white/85 hover:text-white",
                          )}
                        >
                          {item.label}
                        </Link>

                        {children && (
                          <button
                            type="button"
                            onClick={() => setOpenGroup(expanded ? null : item.label)}
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={expanded}
                            className={cn(
                              "grid size-7 shrink-0 place-items-center rounded-full border transition-colors",
                              expanded
                                ? "border-transparent bg-white text-ink-950"
                                : "border-white/12 text-white/45",
                            )}
                          >
                            <ChevronDown
                              className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {children && expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="border-l border-white/10 pb-2 pl-3">
                              {children.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={onClose}
                                    className="block py-[5px] text-[13px] font-medium leading-snug text-white/55 transition-colors hover:text-white"
                                  >
                                    {child.label}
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

              {/* The reference closes on a rule and two pills. */}
              <motion.div
                custom={nav.length + 1}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="mt-4 grid gap-2 border-t border-white/10 pt-4"
              >
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="flex h-11 items-center justify-center rounded-full bg-white text-[14px] font-semibold text-ink-950 transition-colors hover:bg-white/90"
                >
                  Start Your Project
                </Link>

                {/*
                  The bar picks one number; a menu has room for all three, and
                  someone opening this on a phone is the visitor most likely to
                  be about to dial. Kept from the old panel — the reference has
                  a second pill here and this is what ours has to say in it.
                */}
                {REGIONS.map((r) => {
                  const phone = REGION_PHONE[r];
                  return (
                    <a
                      key={r}
                      href={phone.tel}
                      className="flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 text-[13px] font-semibold text-white transition-colors hover:border-white/35"
                    >
                      <Phone className="size-3.5 text-brand-magenta" />
                      <span className="text-white/45">{phone.office}</span>
                      {phone.number}
                    </a>
                  );
                })}
              </motion.div>

              <motion.div
                custom={nav.length + 2}
                variants={ROW}
                initial="hidden"
                animate="show"
                className="mt-4 flex justify-center gap-2 border-t border-white/10 pt-4"
              >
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
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
