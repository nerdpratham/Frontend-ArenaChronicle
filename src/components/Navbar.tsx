import { useState } from "react";

const links = [
  { href: "#scores", label: "Scores" },
  { href: "#sports", label: "Sports" },
  { href: "#news", label: "News" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="arena-header" id="top">
      <nav className="arena-shell arena-nav" aria-label="Main navigation">
        <a className="arena-wordmark" href="/" aria-label="Arena Chronicle home">
          <span className="arena-brand-mark hex-clip" aria-hidden="true">A</span>
          <span>Arena <strong>Chronicle</strong></span>
        </a>

        <button
          className="arena-menu-button"
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span aria-hidden="true">{mobileOpen ? "×" : "☰"}</span>
        </button>

        <div id="main-navigation" className="arena-nav-links" data-open={mobileOpen}>
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>
          ))}
        </div>

        <a className="arena-sign-in" href="/login">Sign in <span aria-hidden="true">→</span></a>
      </nav>
    </header>
  );
}
