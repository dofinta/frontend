import { useEffect } from "react";

const scriptId = "tawk-to-widget";
const widgetUrl = "https://embed.tawk.to/6b1a8cd1916d8943c680388c/1k9frc537";

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>;
    Tawk_LoadStart?: Date;
  }
}

export function TawkToChat() {
  useEffect(() => {
    if (document.getElementById(scriptId)) {
      return;
    }

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.id = scriptId;
    script.async = true;
    script.src = widgetUrl;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    script.addEventListener("error", () => {
      console.error("Could not load the Tawk.to live chat widget");
    });
    document.head.appendChild(script);
  }, []);

  return null;
}
