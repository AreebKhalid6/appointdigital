"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Dialog shell shared by the timed meeting invite and the package order form:
 * scrim, scroll lock, Escape, backdrop click, focus trap and focus restore.
 * Callers supply only the contents of the white panel.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  panelClassName,
  closeClassName,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  panelClassName?: string;
  closeClassName?: string;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    openerRef.current = document.activeElement;
    document.body.style.overflow = "hidden";

    // getClientRects() rather than offsetParent: everything in here descends
    // from a fixed-position overlay, where offsetParent gets unreliable.
    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (el) => el.getClientRects().length > 0,
      );

    // Open ready to fill in, not ready to dismiss: the first form control wins,
    // so a link that happens to sit earlier in the panel — the meeting invite's
    // phone number, say — doesn't take the focus instead.
    const items = focusables();
    const field = items.find((el) => ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
    (field ?? items.find((el) => el !== closeRef.current) ?? items[0])?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const edge = e.shiftKey ? list[0] : list[list.length - 1];
      const inside = panelRef.current?.contains(document.activeElement);
      if (!inside || document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? list[list.length - 1] : list[0]).focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      (openerRef.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
  const rise = reduceMotion
    ? fade
    : {
        initial: { opacity: 0, y: 28, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16, scale: 0.98 },
      };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          {...fade}
          transition={{ duration: 0.25 }}
        >
          <div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={cn(
              "no-scrollbar relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto rounded-3xl bg-white text-left shadow-[0_40px_120px_-24px_rgba(5,5,12,0.7)]",
              panelClassName,
            )}
            {...rise}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={cn(
                "absolute right-3.5 top-3.5 z-10 grid size-8 place-items-center rounded-full bg-mist-100 text-slate-body shadow-sm transition-colors hover:bg-mist-200 hover:text-slate-heading",
                closeClassName,
              )}
            >
              <X className="size-4" />
            </button>

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
