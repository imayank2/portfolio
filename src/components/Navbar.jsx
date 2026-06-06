import "./Navbar.css";

const links = ["About", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const handleScroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <a href="#hero" className="nav-logo">
        Mayank<span>.</span>
      </a>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l}>
            <button onClick={() => handleScroll(l)} className="nav-btn">
              {l}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
