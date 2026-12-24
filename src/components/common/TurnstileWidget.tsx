import { useEffect, useRef, useState } from "react";

const TURNSTILE_SITE_KEY = "0x4AAAAAAGpKkQlUffHOjJX0";

type TurnstileOptions = {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  callback?: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
  "response-field"?: boolean;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

let turnstileSdkPromise: Promise<void> | undefined;

function loadTurnstileSdk() {
  if (window.turnstile) {
    return Promise.resolve();
  }

  if (!turnstileSdkPromise) {
    turnstileSdkPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        turnstileSdkPromise = undefined;
        script.remove();
        reject(new Error("Turnstile could not be loaded."));
      };
      document.head.appendChild(script);
    });
  }

  return turnstileSdkPromise;
}

export function TurnstileWidget({
  onVerify,
  onExpire,
}: {
  onVerify: (token: string) => void;
  onExpire: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const [error, setError] = useState(false);

  onVerifyRef.current = onVerify;
  onExpireRef.current = onExpire;

  useEffect(() => {
    let active = true;

    loadTurnstileSdk()
      .then(() => {
        if (!active || !containerRef.current || !window.turnstile) {
          return;
        }
        widgetId.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          "response-field": false,
          callback: (token) => onVerifyRef.current(token),
          "expired-callback": () => onExpireRef.current(),
          "error-callback": () => setError(true),
        });
      })
      .catch(() => {
        if (active) {
          setError(true);
        }
      });

    return () => {
      active = false;
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, []);

  return (
    <div className="mt-6">
      <div ref={containerRef} />
      {error && (
        <p className="text-xs text-destructive" role="alert">
          Verification couldn&apos;t load. Please refresh the page and try again.
        </p>
      )}
    </div>
  );
}
