import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import {
  flushPendingSectionScroll,
  requestSectionScroll,
  scrollToSection,
} from "@/lib/scrollToSection";
import { Logo } from "./Logo";

export const navItems = [
  { label: "Home", hash: "top" },
  { label: "Features", hash: "features" },
  { label: "Pricing", hash: "pricing" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (pathname === "/") {
      flushPendingSectionScroll();
    }
  }, [pathname]);

  const handleSectionNav = (event: ReactMouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    setOpen(false);
    if (pathname !== "/") {
      requestSectionScroll(hash);
      navigate({ to: "/" });
      return;
    }
    scrollToSection(hash);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-border bg-background/80 backdrop-blur-lg" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" onClick={(event) => handleSectionNav(event, "top")} aria-label="Dofinta home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <Link
              key={n.hash}
              to="/"
              onClick={(event) => handleSectionNav(event, n.hash)}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary-glow"
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground transition-transform hover:scale-[1.03]"
            activeProps={{ className: "ring-2 ring-primary-glow/60" }}
          >
            Dofinta X.1 <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
        <button
          className="rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6">
              {navItems.map((n) => (
                <Link
                  key={n.hash}
                  to="/"
                  onClick={(event) => handleSectionNav(event, n.hash)}
                  className="border-b border-border py-3 text-sm font-semibold uppercase tracking-[0.2em] text-foreground"
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/product"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-gold py-3 text-center text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground"
              >
                Dofinta X.1
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
