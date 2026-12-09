/**
 * Tawk.to live chat. The widget is hidden; Live chat on the site opens it.
 */
declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      minimize?: () => void;
      showWidget?: () => void;
      hideWidget?: () => void;
      onLoad?: () => void;
      onChatMinimized?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

export const TAWK_SRC = "https://embed.tawk.to/674501c22480f5b4f5a3f538/1idiotol5";

export function openLiveChat() {
  if (typeof window === "undefined") return;

  const api = window.Tawk_API;
  if (typeof api?.maximize === "function") {
    api.showWidget?.();
    api.maximize();
    return;
  }

  window.Tawk_API = window.Tawk_API || {};
  const previous = window.Tawk_API.onLoad;
  window.Tawk_API.onLoad = function () {
    previous?.();
    window.Tawk_API?.showWidget?.();
    window.Tawk_API?.maximize?.();
  };
}
