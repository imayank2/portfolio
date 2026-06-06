import SectionHeader from "./SectionHeader";
import "./About.css";

const stats = [
  { number: "300+", label: "DSA Problems Solved" },
  { number: "3", label: "Internships Completed" },
  { number: "Top 6%", label: "Naukri Young Turks" },
  { number: "7,889", label: "TCS CodeVita AIR" },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <SectionHeader number="01" label="About" title="Who I Am" />
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a final-year <strong>Computer Science student</strong> at Dr. A.P.J. Abdul
            Kalam Technical University (2022–2026), passionate about building robust software
            that solves real problems.
          </p>
          <p>
            From <strong>LLM post-training and evaluation</strong> at Ethara AI to building
            full-stack enterprise applications at Infosys — I've worked across the full
            spectrum of modern software development.
          </p>
          <p>
            I specialize in <strong>Java + Spring Boot</strong> for backend systems and{" "}
            <strong>React.js</strong> for frontend, with growing expertise in{" "}
            <strong>AI/LLM integration</strong>. I enjoy solving algorithmic challenges and
            have 300+ problems solved on LeetCode and GeeksforGeeks.
          </p>
        </div>
        <div className="about-stats">
          {stats.map((s) => (
            <div className="stat-card hoverable" key={s.label}>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
