import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";

const steps = [
  ["Build Workforce Profiles", "Organize employee information, qualifications, experience, and skills."],
  ["Define Role Requirements", "Establish job roles and their required competencies."],
  ["Evaluate Capabilities", "Assess employee proficiency and compare skills against role requirements."],
  ["Identify Skills Gaps", "Understand capability gaps and prioritize development needs."],
  ["Track Workforce Development", "Monitor development progress and review workforce intelligence reports."],
] as const;

export function HowItWorks() {
  return (
    <section className="relative bg-secondary py-24">
      <SlideFrame />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <SectionHeading eyebrow="How it works" title={<>Start<br />with clarity</>} intro="A structured five-step journey from scattered records to an organization that understands its own capabilities." />
        <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-7 before:top-6 before:w-px before:bg-primary/30">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <li className="panel relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-full py-3 pl-3 pr-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-background font-display text-2xl font-bold text-primary-glow ring-1 ring-primary/50">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide">{t}</h3>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
