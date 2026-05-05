"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navItems = [
  { href: "#project", label: "Project" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Tech" },
  { href: "#contact", label: "Contact" },
  { href: "/web-dashboard/index.html", label: "Dashboard", isButton: true }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    return () => {
      document.documentElement.classList.remove("menu-open");
      document.body.classList.remove("menu-open");
    };
  }, [isOpen]);

  return (
    <header className={`site-header${isScrolled ? " scrolled" : ""}`}>
      <nav className="nav" aria-label="Navigasi utama">
        <a className="brand" href="#home" aria-label="Rulif - Home">
          <img src="/assets/img_Rulif_logo.png" alt="Rulif Logo" />
        </a>

        <button
          className={`nav-toggle${isOpen ? " open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          <svg className="icon-menu" width="22" height="22" viewBox="0 0 22 22" fill="none">
            <line x1="3" y1="8" x2="19" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="3" y1="14" x2="11" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <svg className="icon-close" width="22" height="22" viewBox="0 0 22 22" fill="none">
            <line x1="5" y1="5" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="17" y1="5" x2="5" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className={`nav-links${isOpen ? " open" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.isButton ? "btn-dashboard" : ""}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}