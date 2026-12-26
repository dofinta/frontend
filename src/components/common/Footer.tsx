import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Facebook, Globe, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { requestSectionScroll, scrollToSection } from "@/lib/scrollToSection";
import { Logo } from "./Logo";
import { navItems } from "./Header";

export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  const handleSectionNav = (event: ReactMouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    if (pathname !== "/") {
      requestSectionScroll(hash);
      navigate({ to: "/" });
      return;
    }
    scrollToSection(hash);
  };

  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Workforce skills management and talent intelligence — giving organizations clear
            visibility into capabilities, gaps and development.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/company/dofinta/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dofinta on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary-glow"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="https://www.facebook.com/Dofinta0/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dofinta on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary-glow"
            >
              <Facebook className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="https://www.youtube.com/@Dofinta0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dofinta on YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary-glow"
            >
              <Youtube className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="https://www.pinterest.com/Dofinta0/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dofinta on Pinterest"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary-glow"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path
                  fill="currentColor"
                  d="M12.04 0C5.4 0 .04 5.36.04 12c0 5.08 3.16 9.42 7.62 11.18-.1-.95-.2-2.41.04-3.45.22-.95 1.42-6.03 1.42-6.03s-.36-.72-.36-1.79c0-1.68.97-2.93 2.18-2.93 1.03 0 1.53.77 1.53 1.7 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.25 3.78-5.5 0-2.88-2.07-4.89-5.02-4.89-3.42 0-5.43 2.56-5.43 5.21 0 1.03.4 2.14.9 2.74.1.12.11.23.08.35l-.34 1.36c-.05.22-.18.27-.41.16-1.54-.72-2.5-2.97-2.5-4.78 0-3.89 2.83-7.46 8.15-7.46 4.28 0 7.61 3.05 7.61 7.13 0 4.25-2.68 7.67-6.4 7.67-1.25 0-2.43-.65-2.83-1.41l-.77 2.94c-.28 1.07-1.03 2.41-1.53 3.23 1.15.36 2.37.55 3.64.55 6.63 0 12-5.36 12-12S18.67 0 12.04 0Z"
                />
              </svg>
            </a>
            <a
              href="https://www.crunchbase.com/organization/dofinta"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dofinta on Crunchbase"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary-glow"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path
                  fill="currentColor"
                  d="M21.6 0H2.4A2.41 2.41 0 0 0 0 2.4v19.2A2.41 2.41 0 0 0 2.4 24h19.2a2.41 2.41 0 0 0 2.4-2.4V2.4A2.41 2.41 0 0 0 21.6 0ZM7.045 14.465A2.11 2.11 0 0 0 9.84 13.42h1.66a3.69 3.69 0 1 1 0-1.75H9.84a2.11 2.11 0 1 0-2.795 2.795Zm11.345.845a3.55 3.55 0 0 1-1.06.63 3.68 3.68 0 0 1-3.39-.38v.38h-1.51V5.37h1.5v4.11a3.74 3.74 0 0 1 1.8-.63H16a3.67 3.67 0 0 1 2.39 6.46Zm-.223-2.766a2.104 2.104 0 1 1-4.207 0 2.104 2.104 0 0 1 4.207 0Z"
                />
              </svg>
            </a>
            <a
              href="https://www.f6s.com/dofinta"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dofinta on F6S"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border font-display text-xs font-bold tracking-tight text-muted-foreground transition-colors hover:text-primary-glow"
            >
              F6S
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.hash}>
                <Link
                  to="/"
                  onClick={(event) => handleSectionNav(event, n.hash)}
                  className="text-muted-foreground hover:text-primary-glow"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/product" className="text-muted-foreground hover:text-primary-glow">
                Product
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" />
              <a href="https://dofinta.net/" className="hover:text-primary-glow">
                dofinta.net
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:into@dofinta.net" className="hover:text-primary-glow">
                into@dofinta.net
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                SL:{" "}
                <a href="tel:+94707013452" className="hover:text-primary-glow">
                  +94707013452
                </a>
                <br />
                USA:{" "}
                <a href="tel:+12135550198" className="hover:text-primary-glow">
                  +1-213-555-0198
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong className="font-semibold text-foreground">Dofinta PVT LTD</strong>
                <br />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=No+110%2C+High+Level+Rd%2C+Nugegoda%2C+Sri+Lanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-glow"
                >
                  No 110, High Level Rd, Nugegoda, Sri Lanka
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong className="font-semibold text-foreground">Dofinta LLC</strong>
                <br />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=822+E.+20th+St%2C+Los+Angeles%2C+CA+90011%2C+USA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-glow"
                >
                  822 E. 20th St, Los Angeles, CA 90011, USA
                </a>
              </span>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Legal</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/privacy" className="text-muted-foreground hover:text-primary-glow">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="text-muted-foreground hover:text-primary-glow">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Dofinta. All rights reserved.
      </div>
    </footer>
  );
}
