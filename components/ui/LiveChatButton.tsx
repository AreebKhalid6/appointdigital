"use client";

import { openLiveChat } from "@/lib/tawk";

/** Opens the Tawk.to widget. Used anywhere the site says Live chat. */
export function LiveChatButton({
  className,
  children,
  title,
  "aria-label": ariaLabel,
}: {
  className?: string;
  children: React.ReactNode;
  title?: string;
  "aria-label"?: string;
}) {
  return (
    <button
      type="button"
      onClick={openLiveChat}
      className={className}
      title={title}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
