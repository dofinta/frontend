import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";
import employeeSkillsImage from "../../assets/Employee & Skills Management.png";
import roleSkillsImage from "../../assets/Role & Skills Management.png";
import skillsAssessmentImage from "../../assets/Skills Assessment & Gap Management.png";
import workforceIntelligenceImage from "../../assets/Workforce Intelligence.png";
import talentDevelopmentImage from "../../assets/Talent Development.png";
import workforceGovernanceImage from "../../assets/Workforce Governance.png";

const features = [
  {
    image: employeeSkillsImage,
    t: "Employee & Skills Management",
    items: [
      "Centralized employee profiles",
      "Skills and qualifications",
      "Certifications and professional experience",
      "Proficiency-level management",
    ],
  },
  {
    image: roleSkillsImage,
    t: "Role & Skills Management",
    items: [
      "Job role profiles",
      "Required competencies",
      "Skills classification",
      "Role-specific proficiency requirements",
    ],
  },
  {
    image: skillsAssessmentImage,
    t: "Skills Assessment & Gap Management",
    items: [
      "Configurable skills assessments",
      "Employee-to-role capability comparisons",
      "Skills gap identification",
      "Development priorities and progress tracking",
    ],
  },
  {
    image: workforceIntelligenceImage,
    t: "Workforce Intelligence",
    items: [
      "Skills distribution",
      "Department-level capability summaries",
      "Proficiency analysis",
      "Workforce reporting",
    ],
  },
  {
    image: talentDevelopmentImage,
    t: "Talent Development",
    items: [
      "Development plans",
      "Assessment histories",
      "Progress monitoring",
      "Internal mobility support",
    ],
  },
  {
    image: workforceGovernanceImage,
    t: "Workforce Governance",
    items: [
      "Role-based access",
      "User permissions",
      "Administrative activity logs",
      "Transparent assessment histories",
    ],
  },
];

export function Features() {
  const [active, setActive] = useState(0);
  const f = features[active] ?? features[0]!;
  return (
    <section id="features" className="relative py-24">
      <SlideFrame />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Core features"
          title="One Platform. Six Ways to Empower Your Workforce."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <ol className="space-y-3">
            {features.map((x, i) => (
              <li key={x.t}>
                <button
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${i === active ? "border-primary/60 bg-card" : "border-border hover:bg-card/50"}`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-display text-lg font-bold ${i === active ? "border-primary bg-primary text-primary-foreground" : "border-primary/40 text-primary"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 font-display text-lg font-semibold uppercase tracking-wide">
                    {x.t}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <Reveal>
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="panel sticky top-24 rounded-2xl p-8"
            >
              <img src={f.image} alt="" aria-hidden className="h-10 w-10 object-contain" />
              <h3 className="mt-5 font-display text-3xl font-bold uppercase tracking-wide text-primary-glow">
                {f.t}
              </h3>
              <ul className="mt-6 space-y-4">
                {f.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-3 border-b border-border pb-4 last:border-0"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-foreground/90">{it}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
