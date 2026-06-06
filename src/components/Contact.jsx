import { personal } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import "./Contact.css";

const contactLinks = [
  { icon: "✉", label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: "📞", label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: "in", label: "LinkedIn", value: "linkedin.com/in/mayankchauhan8515", href: personal.linkedin },
  { icon: "⌥", label: "GitHub", value: "github.com/imayank2", href: personal.github },
  { icon: "⌘", label: "LeetCode", value: "leetcode.com/u/mayankchauhan8515", href: personal.leetcode },
];

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <SectionHeader number="06" label="Contact" title="Get In Touch" />
      <div className="contact-inner">
        <div className="contact-cta">
          <div className="big-cta">
            Let's<br />
            <span className="cta-accent">Build</span><br />
            <span className="cta-stroke">Together</span>
          </div>
          <p className="contact-sub">
            I'm open to full-time roles, internships, and freelance projects. If you're
            looking for a Full Stack Developer who bridges backend engineering with AI
            capabilities, let's talk.
          </p>
        </div>
        <div className="contact-links">
          {contactLinks.map((c) => (
            <a href={c.href} target="_blank" rel="noreferrer" className="contact-link hoverable" key={c.label}>
              <div className="contact-link-icon">{c.icon}</div>
              <div>
                <div className="contact-link-label">{c.label}</div>
                <div className="contact-link-value">{c.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
