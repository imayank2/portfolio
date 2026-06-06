import { personal } from "../data/portfolio";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid" />
      <div className="hero-content">
        <div className="hero-tag">Available for opportunities</div>
        <h1 className="hero-name">
          Mayank
          <br />
          <span className="hero-name-stroke">Chauhan</span>
        </h1>
        <p className="hero-role">Full Stack Developer</p>
        <p className="hero-desc">{personal.tagline}</p>
        <p className="hero-subdesc">
          Java · Spring Boot · React.js · Node.js · LLM Integration
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="btn btn-primary">View Projects →</a>
          <a href={`mailto:${personal.email}`} className="btn btn-outline">Get in Touch</a>
          <a href={personal.github} target="_blank" rel="noreferrer" className="btn btn-outline">
            GitHub ↗
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line" />
        Scroll to explore
      </div>
    </section>
  );
}
