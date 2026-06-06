import { skills } from "../data/portfolio";
import "./Marquee.css";

const items = [...skills, ...skills];

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {items.map((s, i) => (
          <div className="marquee-item" key={i}>
            <span>✦</span> {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}
