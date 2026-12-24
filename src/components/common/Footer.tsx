import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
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
          <div className="mt-5 flex gap-3">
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
