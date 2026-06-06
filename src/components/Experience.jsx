import { experience } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="exp-section" id="experience">
      <SectionHeader number="03" label="Experience" title="Work History" />
      <div className="exp-list">
        {experience.map((e) => (
          <div className="exp-card hoverable" key={e.company}>
            <div className="exp-header">
              <div>
                <div className="exp-company">{e.company}</div>
                <div className="exp-role">
                  {e.role} · {e.type}
                </div>
              </div>
              <div className="exp-right">
                <div className="exp-period">{e.period}</div>
                {e.cert && (
                  <a href={e.cert} target="_blank" rel="noreferrer" className="cert-link">
                    View Certificate ↗
                  </a>
                )}
              </div>
            </div>
            <p className="exp-desc">{e.description}</p>
            <div className="exp-tags">
              {e.tags.map((t) => (
                <span className="exp-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
