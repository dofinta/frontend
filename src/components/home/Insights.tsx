import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";
import workflowBackground from "../../assets/Workflow bg.png";

const benefits = [
  "Better workforce visibility",
  "Improved skills distribution analysis",
  "More informed talent allocation",
  "Structured development planning",
  "Better understanding of organizational capabilities",
];

export function Benefits() {
  return (
    <section className="relative overflow-hidden py-24">
      <img
        src={workflowBackground}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-fade" />
      <SlideFrame />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <SectionHeading
          eyebrow="Workforce intelligence"
          title="Decisions built on capability, not guesswork"
          intro="Dofinta turns skills records into a living view of what your organization can deliver — and where it needs to grow."
        />
        <div className="space-y-3">
          {benefits.map((b, i) => (
            <Reveal key={b} delay={i * 0.06}>
              <div className="panel flex items-center gap-4 rounded-lg px-5 py-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                <span className="font-medium">{b}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const gap = [
  { s: "Data Analysis", req: 4, cur: 3, p: "Medium" },
  { s: "Stakeholder Management", req: 4, cur: 2, p: "High" },
  { s: "Project Planning", req: 3, cur: 3, p: "Met" },
  { s: "Cloud Platforms", req: 3, cur: 1, p: "High" },
  { s: "Reporting", req: 3, cur: 4, p: "Exceeds" },
];

export function SkillsGap() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-secondary py-24">
      <SlideFrame />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Skills gap management"
            title={
              <>
                Required vs.
                <br />
                Current
              </>
            }
            intro="Compare each employee's proficiency with the role's requirements, see the gap, and set development priorities."
          />
          <Reveal>
            <div className="panel rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                <div>
                  <p className="eyebrow">Role: Operations Analyst</p>
                  <p className="text-xs text-muted-foreground">Illustrative example data</p>
                </div>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded bg-muted-foreground/40" />
                    Required
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded bg-gold" />
                    Current
                  </span>
                </div>
              </div>
              <div className="mt-4 space-y-5">
                {gap.map((g, i) => (
                  <div key={g.s}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{g.s}</span>
                      <span
                        className={
                          g.p === "High"
                            ? "text-destructive"
                            : g.p === "Medium"
                              ? "text-primary"
                              : "text-muted-foreground"
                        }
                      >
                        {g.p === "Met" || g.p === "Exceeds"
                          ? g.p
                          : `Gap ${g.req - g.cur} · ${g.p} priority`}
                      </span>
                    </div>
                    <div className="relative mt-2 h-2.5 rounded-full bg-background">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/40"
                        style={{ width: `${(g.req / 5) * 100}%` }}
                      />
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full bg-gold"
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${(g.cur / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const dist = [
  ["Engineering", 82],
  ["Operations", 64],
  ["Finance", 71],
  ["Sales", 55],
  ["HR", 77],
] as const;
const levels = [
  ["Expert", 14],
  ["Advanced", 28],
  ["Intermediate", 38],
  ["Beginner", 20],
] as const;

function getLiveValue(base: number, tick: number, index: number, range: number) {
  const cycleLength = range * 2 + 1;
  return base + (((tick * (index + 1) + range) % cycleLength) - range);
}

export function Analytics() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTick((currentTick) => currentTick + 1);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="relative py-24">
      <SlideFrame />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Analytics & insights"
          title="Workforce dashboards"
          intro="Live demo dashboards with simulated sample data updating every three seconds."
        />
        <p className="mt-8 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground md:justify-start">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" aria-hidden />
          Simulated live data
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="panel rounded-2xl p-6 lg:col-span-2">
            <p className="eyebrow">Department capability</p>
            <div className="mt-6 flex h-48 items-end gap-4">
              {dist.map(([d, baseValue], i) => {
                const value = getLiveValue(baseValue, tick, i, 3);
                return (
                  <div
                    key={d}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs font-semibold text-foreground">{value}%</span>
                    <motion.div
                      className="w-full rounded-t-md bg-gold"
                      initial={reduce ? false : { height: 0 }}
                      whileInView={{ height: `${value}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.6 }}
                    />
                    <span className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                      {d}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal className="panel rounded-2xl p-6" delay={0.1}>
            <p className="eyebrow">Proficiency levels</p>
            <div className="mt-6 space-y-4">
              {levels.map(([label, baseValue], i) => {
                const value = getLiveValue(baseValue, tick, i, 2);
                return (
                  <div key={label}>
                    <div className="flex justify-between text-sm">
                      <span>{label}</span>
                      <span className="text-muted-foreground">{value}%</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-chart-2 transition-[width] duration-700 ease-out"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal className="panel rounded-2xl p-6" delay={0.05}>
            <p className="eyebrow">Role coverage</p>
            <p className="mt-4 font-display text-6xl font-bold text-primary-glow">
              {getLiveValue(86, tick, 1, 2)}%
            </p>
            <p className="text-sm text-muted-foreground">
              of roles have at least one fully qualified holder
            </p>
          </Reveal>
          <Reveal className="panel rounded-2xl p-6" delay={0.1}>
            <p className="eyebrow">Development progress</p>
            <div className="mt-4 flex items-center gap-5">
              <svg viewBox="0 0 36 36" className="h-24 w-24 -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="var(--background)"
                  strokeWidth="3.5"
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="100 100"
                  initial={reduce ? false : { strokeDashoffset: 100 }}
                  whileInView={{
                    strokeDashoffset: 100 - getLiveValue(62, tick, 0, 3),
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                />
              </svg>
              <div>
                <p className="font-display text-4xl font-bold">{getLiveValue(62, tick, 0, 3)}%</p>
                <p className="text-xs text-muted-foreground">plans on track</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="panel rounded-2xl p-6" delay={0.15}>
            <p className="eyebrow">Skills distribution</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Leadership",
                "Analytics",
                "Cloud",
                "Compliance",
                "Negotiation",
                "Python",
                "Coaching",
                "Finance",
              ].map((s, i) => (
                <span
                  key={s}
                  className={`rounded-full border border-border px-3 py-1 text-xs ${i % 3 === 0 ? "bg-primary/20 text-primary-glow" : "text-muted-foreground"}`}
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">All figures illustrative.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const caps = [
  "Employee profile management",
  "Skills classification",
  "Role requirements",
  "Capability assessments",
  "Skills gap tracking",
  "Development management",
  "Workforce dashboards",
  "Reporting and governance",
];

export function Capabilities() {
  return (
    <section className="relative bg-secondary py-24">
      <SlideFrame />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Platform capabilities"
          title="Everything You Need, All in One Place"
          align="center"
        />
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {caps.map((c, i) => (
            <Reveal
              key={c}
              delay={i * 0.04}
              className="bg-secondary p-6 transition-colors hover:bg-card"
            >
              <span className="font-display text-3xl font-bold text-primary/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 font-display text-lg font-semibold uppercase tracking-wide">{c}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
