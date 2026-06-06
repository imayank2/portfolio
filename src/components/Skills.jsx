import { skills } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <SectionHeader number="02" label="Skills" title="Tech Stack" />
      <div className="skills-grid">
        {skills.map((s) => (
          <div
            className={`skill-pill hoverable ${s.featured ? "featured" : ""}`}
            key={s.name}
          >
            {s.name}
          </div>
        ))}
      </div>
    </section>
  );
}
