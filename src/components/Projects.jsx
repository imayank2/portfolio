import { projects } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <SectionHeader number="04" label="Projects" title="Things I've Built" />
      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card hoverable" key={p.name}>
            <div className="project-header">
              <div className="project-number">Project {p.number}</div>
              <div className="project-name">{p.name}</div>
              <p className="project-desc">{p.description}</p>
            </div>
            <div className="project-body">
              <div className="project-tech">
                {p.tech.map((t) => (
                  <span className="tech-badge" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                    ↗ GitHub
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="project-link">
                    ↗ Live
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
