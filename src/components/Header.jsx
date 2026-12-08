import React, { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#experience", label: "The Experience" },
  { href: "#your-brand", label: "Your Brand" },
  { href: "#faq", label: "FAQs" },
];

export default function Header({ onApply }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <nav className="nav" aria-label="Main navigation">
        <a
          href="#"
          className="brand"
          aria-label="Gomzi Lifesciences Factory Visit"
          onClick={closeMenu}
        >
          <img
            src="/images/gomzi-logo.webp"
            alt="Gomzi Lifesciences Logo"
            className="logo-img"
            width="172"
            height="63"
          />
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "✕" : "☰"}
        </button>

        <ul className={`nav-links${open ? " active" : ""}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#apply"
              className="btn btn-red btn-sm"
              onClick={() => {
                closeMenu();
                onApply?.();
              }}
            >
              Apply for a Factory Visit
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
