import Script from "next/script";
import { TAWK_SRC } from "@/lib/tawk";

/**
 * Loads Tawk.to with its own bubble hidden, so the site's existing Live chat
 * button is the only launcher.
 */
export function TawkChat() {
  return (
    <Script id="tawk-to" strategy="lazyOnload">{`
      var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
      var _adTawkLoad = Tawk_API.onLoad;
      Tawk_API.onLoad = function(){
        Tawk_API.hideWidget();
        if (_adTawkLoad) _adTawkLoad();
      };
      Tawk_API.onChatMinimized = function(){ Tawk_API.hideWidget(); };
      (function(){
        var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
        s1.async=true;
        s1.src=${JSON.stringify(TAWK_SRC)};
        s1.charset="UTF-8";
        s1.setAttribute("crossorigin","*");
        s0.parentNode.insertBefore(s1,s0);
      })();
    `}</Script>
  );
}
