import { personal } from "../data/portfolio";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Mayank Chauhan. Built with React.</p>
      <p>
        B.Tech CSE · AKTU · India ·{" "}
        <a href={`mailto:${personal.email}`}>{personal.email}</a>
      </p>
    </footer>
  );
}
