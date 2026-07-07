"use client";

import { useEffect, useState, type CSSProperties } from "react";
import "./topbar.css";

const MENU: [string, string][] = [
  ["Usługi", "/#uslugi"],
  ["Realizacje", "/realizacje"],
  ["O nas", "/o-nas"],
  ["Kontakt", "/kontakt"],
];

const PhoneSvg = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

/** Topbar: przezroczysty na samej górze, po zjechaniu wchodzi zblurowane tło.
    `current` podświetla aktywną pozycję. Na mobile: hamburger → pełne menu. */
export function Topbar({ current }: { current?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobilne: blokada scrolla tła + zamykanie klawiszem Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
    <header className={"subbar" + (scrolled ? " is-scrolled" : "") + (menuOpen ? " menu-open" : "")}>
      <a className="logo" href="/" aria-label="mdalakiernia" onClick={() => setMenuOpen(false)}>
        <span className="m">MDA</span><span className="r">LAKIERNIA</span><span className="dotmark" />
      </a>
      <nav className="nav">
        {MENU.map(([label, href]) => (
          <a key={label} href={href} aria-current={current === label ? "page" : undefined}>
            {label}<i className="ln" />
          </a>
        ))}
      </nav>
      <div className="actions">
        <a className="phone" href="tel:+48798913095">
          <span className="ico"><PhoneSvg /></span>
          <span className="meta"><span className="lbl">Zadzwoń</span><br /><span className="num">+48 798 913 095</span></span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="bars" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
    </header>

    {/* Drawer poza <header> — pasek ma backdrop-filter po scrollu, który
        „przyczepiłby" position:fixed; na zewnątrz drawer zawsze liczy się od okna. */}
    <div
      id="mobile-nav"
      className={"mobile-nav" + (menuOpen ? " is-open" : "")}
    >
      <nav className="mobile-nav-list">
        {MENU.map(([label, href], i) => (
          <a key={label} href={href} style={{ "--i": i } as CSSProperties}
            aria-current={current === label ? "page" : undefined}
            onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="mobile-nav-foot">
        <a className="mn-cta" href="/kontakt" onClick={() => setMenuOpen(false)}>Wyceń projekt</a>
        <a className="mn-phone" href="tel:+48798913095">
          <PhoneSvg /> +48 798 913 095
        </a>
      </div>
    </div>
    </>
  );
}
