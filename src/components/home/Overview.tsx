import { Reveal, SectionHeading, SlideFrame } from "../common/Reveal";
import centralizedSkillsImage from "../../assets/Centralized skills information.png";
import qualificationsImage from "../../assets/Qualifications & experience.png";
import roleCompetenciesImage from "../../assets/Role-based competencies.png";
import capabilityVisibilityImage from "../../assets/Capability visibility.png";
import skillsGapImage from "../../assets/Skills gap identification.png";
import developmentPlanningImage from "../../assets/Development & planning.png";
import overviewImage from "../../assets/Platform.png";

const points = [
  {
    image: centralizedSkillsImage,
    t: "Centralized skills information",
    d: "One structured home for every employee's skills.",
  },
  {
    image: qualificationsImage,
    t: "Qualifications & experience",
    d: "Certifications and history kept as structured records.",
  },
  {
    image: roleCompetenciesImage,
    t: "Role-based competencies",
    d: "Each role defines the capabilities it requires.",
  },
  {
    image: capabilityVisibilityImage,
    t: "Capability visibility",
    d: "See what your workforce can do today.",
  },
  {
    image: skillsGapImage,
    t: "Skills gap identification",
    d: "Compare people against role requirements.",
  },
  {
    image: developmentPlanningImage,
    t: "Development & planning",
    d: "Turn gaps into structured development plans.",
  },
];

export function Overview() {
  return (
    <section className="relative bg-secondary py-24">
      <SlideFrame />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Platform overview"
            title="See the Skills Behind Your Workforce"
            intro="Most organizations hold skills data in spreadsheets, CVs and memory. Dofinta brings it into one structured system so capability decisions rest on evidence."
          />
          <Reveal delay={0.1}>
            <img
              src={overviewImage}
              alt="Team reviewing workforce skills and platform analytics"
              loading="lazy"
              className="mt-8 aspect-[4/3] w-full rounded-xl object-cover shadow-2xl"
            />
          </Reveal>
        </div>
        <div className="grid content-center gap-4 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.05}>
              <div className="panel h-full rounded-xl p-5 transition-transform hover:-translate-y-1">
                <img src={p.image} alt="" aria-hidden className="h-10 w-10 object-contain" />
                <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-wide">
                  {p.t}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
