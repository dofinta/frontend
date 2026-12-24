import { Building2, Clock3, Globe, Mail, MapPin, Phone } from "lucide-react";
import { ValidationError, useForm } from "@formspree/react";
import { useState } from "react";
import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";
import { TurnstileWidget } from "../common/TurnstileWidget";

const values = [
  {
    icon: Building2,
    t: "Built for real organizations",
    d: "Designed around the way HR and operations teams actually manage skills, roles, and development.",
  },
  {
    icon: Globe,
    t: "A single source of truth",
    d: "Bring scattered skills data into one structured, reliable view of workforce capability.",
  },
  {
    icon: Clock3,
    t: "Clarity that compounds",
    d: "Better visibility today makes every planning, staffing, and development decision stronger tomorrow.",
  },
];

export function About() {
  return (
    <section id="about" className="relative bg-secondary py-24">
      <SlideFrame />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <SectionHeading
          eyebrow="About Dofinta"
          title="Built to make workforce capability visible"
          intro="Dofinta is a workforce skills and talent intelligence platform. We help organizations understand the capabilities they have, the gaps they need to close, and the development paths that move people forward — all in one structured system."
        />
        <div className="grid content-center gap-4">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.06}>
              <div className="panel flex gap-5 rounded-xl p-5">
                <v.icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide">
                    {v.t}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const contactItems: {
  icon: typeof Mail;
  label: string;
  values: { value: string; href: string | null }[];
}[] = [
  {
    icon: Mail,
    label: "Email",
    values: [{ value: "into@dofinta.net", href: "mailto:into@dofinta.net" }],
  },
  {
    icon: Phone,
    label: "Phone",
    values: [
      { value: "+94707013452", href: "tel:+94707013452" },
      { value: "+1-213-555-0198", href: "tel:+12135550198" },
    ],
  },
  {
    icon: MapPin,
    label: "Offices",
    values: [
      {
        value: "Sri Lanka office — Dofinta PVT LTD, No 110, High Level Rd, Nugegoda",
        href: "https://www.google.com/maps/search/?api=1&query=No+110%2C+High+Level+Rd%2C+Nugegoda%2C+Sri+Lanka",
      },
      {
        value: "USA office — Dofinta LLC, 822 E. 20th St, Los Angeles, CA 90011",
        href: "https://www.google.com/maps/search/?api=1&query=822+E.+20th+St%2C+Los+Angeles%2C+CA+90011%2C+USA",
      },
    ],
  },
  {
    icon: Globe,
    label: "Website",
    values: [{ value: "dofinta.net", href: "https://dofinta.net/" }],
  },
];

const inputClass =
  "w-full rounded-xl border border-border/80 bg-background/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition duration-200 hover:border-primary/40 focus:border-primary focus:bg-background/80 focus:ring-4 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground";

export function Contact() {
  const [state, handleSubmit, reset] = useForm("meakenrb");
  const [turnstileToken, setTurnstileToken] = useState("");

  return (
    <section id="contact" className="relative py-24">
      <SlideFrame />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk about your workforce"
            intro="Ready to see Dofinta in action? Reach out for a demo or to discuss how skills intelligence can support your organization."
          />
          <div className="mt-8 space-y-4">
            {contactItems.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card text-primary">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      {c.label}
                    </p>
                    <div className="space-y-1">
                      {c.values.map((v) =>
                        v.href ? (
                          <a
                            key={v.value}
                            href={v.href}
                            target={c.label === "Offices" ? "_blank" : undefined}
                            rel={c.label === "Offices" ? "noopener noreferrer" : undefined}
                            className="block font-medium text-foreground hover:text-primary-glow"
                          >
                            {v.value}
                          </a>
                        ) : (
                          <p key={v.value} className="font-medium text-foreground">
                            {v.value}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <form className="panel rounded-2xl p-7 sm:p-8" onSubmit={handleSubmit}>
            <p className="eyebrow">Request a demo</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Share a few details and we&apos;ll get back to you.
            </p>
            {state.succeeded ? (
              <div
                className="mt-7 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm text-foreground"
                role="status"
              >
                <p>
                  Thanks for reaching out. Your request has been sent, and we&apos;ll be in touch.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTurnstileToken("");
                    reset();
                  }}
                  className="mt-4 rounded-full border border-primary/50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary-glow transition-colors hover:bg-primary/10"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>Name</span>
                    <input
                      name="name"
                      required
                      autoComplete="name"
                      className={inputClass}
                      placeholder="Your name"
                    />
                    <div className="mt-1 text-xs text-destructive">
                      <ValidationError field="name" errors={state.errors} />
                    </div>
                  </label>
                  <label className="block">
                    <span className={labelClass}>Work email</span>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={inputClass}
                      placeholder="you@company.com"
                    />
                    <div className="mt-1 text-xs text-destructive">
                      <ValidationError field="email" errors={state.errors} />
                    </div>
                  </label>
                </div>
                <label className="mt-5 block">
                  <span className={labelClass}>Company</span>
                  <input
                    name="company"
                    autoComplete="organization"
                    className={inputClass}
                    placeholder="Company name"
                  />
                  <div className="mt-1 text-xs text-destructive">
                    <ValidationError field="company" errors={state.errors} />
                  </div>
                </label>
                <label className="mt-5 block">
                  <span className={labelClass}>Message</span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className={`${inputClass} min-h-[140px] resize-y leading-relaxed`}
                    placeholder="Tell us about your workforce needs..."
                  />
                  <div className="mt-1 text-xs text-destructive">
                    <ValidationError field="message" errors={state.errors} />
                  </div>
                </label>
                {state.errors && (
                  <p className="mt-4 text-sm text-destructive" role="alert">
                    Your request couldn&apos;t be sent. Please review any field errors and try
                    again.
                  </p>
                )}
                <TurnstileWidget
                  onVerify={setTurnstileToken}
                  onExpire={() => setTurnstileToken("")}
                />
                <input type="hidden" name="cf-turnstile-response" value={turnstileToken} readOnly />
                <button
                  type="submit"
                  disabled={state.submitting || !turnstileToken}
                  className="mt-7 w-full rounded-full bg-gold px-6 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground shadow-[0_10px_30px_-12px_var(--primary)] transition-all duration-200 hover:scale-[1.01] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {state.submitting ? "Sending..." : "Send request"}
                </button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
