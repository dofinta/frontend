import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

const preferenceKey = "dofinta-cookie-consent";
const closedKey = "dofinta-cookie-notice-closed";

export function CookieBanner() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const preference = window.localStorage.getItem(preferenceKey);
      const closedThisSession = window.sessionStorage.getItem(closedKey) === "true";
      setVisible(preference !== "accepted" && preference !== "rejected" && !closedThisSession);
    } catch (error) {
      console.error("Could not read the cookie notice preference", error);
      setVisible(true);
      setStorageError("Your browser couldn't read your saved cookie preference.");
    }
    setReady(true);
  }, []);

  const choosePreference = (preference: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(preferenceKey, preference);
      window.sessionStorage.removeItem(closedKey);
      setVisible(false);
    } catch (error) {
      console.error("Could not save the cookie preference", error);
      setStorageError("Your choice couldn't be saved. You can close this notice for this session.");
    }
  };

  const closeForSession = () => {
    try {
      window.sessionStorage.setItem(closedKey, "true");
    } catch (error) {
      console.error("Could not save the cookie notice session state", error);
    }
    setVisible(false);
  };

  if (!ready || !visible) {
    return null;
  }

  return (
    <aside
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-5xl rounded-2xl border border-primary/30 bg-background/95 p-5 shadow-panel backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-8"
    >
      <div className="min-w-0 flex-1">
        <p className="eyebrow">Cookie notice</p>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">
          Tawk.to live chat may use cookies when loaded or used, and PayPal Sandbox may use
          essential cookies during checkout. Accept or Reject saves your choice but does not disable
          either service. Read our{" "}
          <Link to="/privacy" className="font-semibold text-primary-glow underline">
            Privacy Policy
          </Link>
          . Closing leaves your choice unset.
        </p>
        {storageError && (
          <p className="mt-2 text-xs text-destructive" role="alert">
            {storageError}
          </p>
        )}
      </div>
      <div className="mt-4 flex shrink-0 flex-wrap items-center gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => choosePreference("rejected")}
          className="rounded-full border border-primary/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-primary-glow transition-colors hover:bg-primary/10"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choosePreference("accepted")}
          className="rounded-full bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={closeForSession}
          aria-label="Close cookie notice"
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </aside>
  );
}
