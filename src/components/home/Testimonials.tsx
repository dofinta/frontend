import { Quote } from "lucide-react";
import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";

const testimonials = [
  {
    quote:
      "Dofinta gave us a clear view of the skills we actually have across teams. Planning development conversations became much more grounded.",
    name: "Nadia Rahman",
    role: "HR Director, Regional Services Group",
  },
  {
    quote:
      "The gap analysis made role readiness visible for the first time. We can now prioritize training based on real capability needs instead of assumptions.",
    name: "Arun Kumar",
    role: "Operations Manager, Manufacturing Firm",
  },
  {
    quote:
      "Having profiles, role requirements, and development plans in one place has helped our managers make better talent decisions with confidence.",
    name: "Emily Johnson",
    role: "People & Talent Lead, Technology Company",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24">
      <SlideFrame />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by teams building capability"
          intro="Hear how organizations use Dofinta to bring clarity to skills, roles, and development."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="panel flex h-full flex-col rounded-2xl p-7">
                <Quote className="h-8 w-8 text-primary/70" aria-hidden />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-foreground/90">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="font-display text-lg font-semibold uppercase tracking-wide text-primary-glow">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
