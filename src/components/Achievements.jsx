import { achievements } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import "./Achievements.css";

export default function Achievements() {
  return (
    <section className="ach-section" id="achievements">
      <SectionHeader number="05" label="Achievements" title="Recognition" />
      <div className="ach-grid">
        {achievements.map((a) => (
          <div className="ach-card hoverable" key={a.title}>
            <div className="ach-icon">{a.icon}</div>
            <div className="ach-text">
              <strong>{a.title}</strong>
              {a.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
