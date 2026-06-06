import "./SectionHeader.css";

export default function SectionHeader({ number, label, title }) {
  return (
    <div className="section-header">
      <div className="section-label">
        {number} — {label}
      </div>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}
