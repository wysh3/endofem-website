"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/how-it-works", label: "How it Works" },
  { href: "/ways-to-meet", label: "Clinical Science" },
  { href: "/trust", label: "Validation" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [footerNavigationVisible, setFooterNavigationVisible] = useState(false);

  useEffect(() => {
    const footerNavigation = document.querySelector(".footer-links");
    if (!footerNavigation) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterNavigationVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(footerNavigation);
    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  // While the sheet is open it owns the screen: lock the page and honour Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const { style } = document.body;
    const previousOverflow = style.overflow;
    style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${isHome ? " site-header-home" : ""}${menuOpen ? " is-menu-open" : ""}`}>
        <Link className="site-brand" href="/" aria-label="EndoFem home">
          <span>endofem</span>
        </Link>

        <nav className={footerNavigationVisible ? "site-primary-nav is-echoed" : "site-primary-nav"} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              className={pathname === link.href ? "is-active" : ""}
              href={link.href}
              key={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-end">
          <Link className="nav-cta" href="/join">Partner With Us</Link>
          <button
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="menu-toggle"
            onClick={() => {
              setMenuOpen((open) => !open);
            }}
            type="button"
          >
            <span className={menuOpen ? "is-open" : ""} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              className={pathname === link.href ? "is-active" : ""}
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link className="mobile-menu-cta" href="/join" onClick={() => setMenuOpen(false)}>Partner With Us</Link>
        </nav>
      </div>
    </>
  );
}
