"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Guides" },
  { href: "/blog/sikar-school-admissions-faq", label: "Admissions" },
  { href: "#contact", label: "Contact" },
];

// Port of the original script.js: sticky shadow on scroll, mobile menu toggle.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`} id="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo" onClick={close}>
          SikarEducationInfo.com
        </Link>

        <button
          type="button"
          className={`navbar-toggle${open ? " is-active" : ""}`}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="navbarMenu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <nav className={`navbar-menu${open ? " is-open" : ""}`} id="navbarMenu" aria-label="Main">
          <ul className="navbar-links">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link" onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
