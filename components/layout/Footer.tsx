"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";
import "./footer.css";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

const SERVICES: [string, string][] = [
  ["Malowanie proszkowe", "/uslugi/malowanie-proszkowe"],
  ["Regeneracja felg", "/uslugi/regeneracja-felg"],
  ["Zaciski", "/uslugi/zaciski"],
  ["Piaskowanie", "/uslugi/piaskowanie"],
  ["Ratujemy klasyki", "/uslugi/ratujemy-klasyki"],
  ["Meble loftowe", "/uslugi/meble-loftowe"],
  ["Konstrukcje", "/uslugi/konstrukcje"],
];

const NAV: [string, string][] = [
  ["Usługi", "/#uslugi"],
  ["Realizacje", "/realizacje"],
  ["O nas", "/o-nas"],
  ["Kontakt", "/kontakt"],
];

const LEGAL: [string, string][] = [
  ["Polityka prywatności", "/polityka-prywatnosci"],
  ["Pliki cookies", "/polityka-prywatnosci#cookies"],
];

const COMPANY: [string, string][] = [
  ["Firma", "MDA Lakiernia Proszkowa Damian Maliszewski"],
  ["Adres", "Piłsudskiego 43, 21-310 Wohyń, woj. lubelskie"],
  ["NIP", "5381861232"],
  ["REGON", "385594828"],
];

export function Footer() {
  const ref = useScrollReveal<HTMLElement>();
  const wmRef = useRef<HTMLDivElement>(null);
  const year = new Date().getFullYear();

  // Znak wodny „MDA" wysuwa się scrollem (parallax sterowany rAF — płynny,
  // odczepiony od zdarzeń scroll). Czyta pozycję stopki co klatkę.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const frame = () => {
      const wm = wmRef.current;
      const f = ref.current;
      if (wm && f) {
        const r = f.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // 0 gdy stopka dopiero wjeżdża od dołu; 1 gdy jest w pełni widoczna (dół strony).
        // Mianownik = wysokość stopki (capped), więc p dochodzi do 1 dokładnie na końcu scrolla.
        const denom = Math.min(r.height, vh * 0.85) || 1;
        const p = clamp((vh - r.top) / denom, 0, 1);
        wm.style.transform = `translate3d(0, ${((1 - p) * 90).toFixed(2)}%, 0)`;
        wm.style.opacity = (0.3 + p * 0.7).toFixed(3);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ref]);

  return (
    <footer className="site-footer" ref={ref}>
      <div className="ft-watermark" aria-hidden="true" ref={wmRef}>MDA</div>

      <div className="ft">
        <div className="ft-main">
          <div className="ft-brand" data-reveal="" style={{ "--i": 0 } as CSSProperties}>
            <div className="fm-logo">MDA<span className="r">.</span></div>
            <p className="fm-claim">
              Lakiernia proszkowa z Wohynia. Trwałe, równe powłoki i precyzyjne przygotowanie
              powierzchni. Felgi, karoseria i konstrukcje stalowe, wykończone porządnie i bez pójścia na skróty.
            </p>
          </div>

          <div className="ft-cols">
            <div className="ft-col" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <h4>Usługi</h4>
              <ul>
                {SERVICES.map(([t, h]) => (
                  <li key={t}><a className="ftsvc" href={h}>{t}</a></li>
                ))}
              </ul>
            </div>

            <div className="ft-col" data-reveal="" style={{ "--i": 2 } as CSSProperties}>
              <h4>Nawigacja</h4>
              <ul>
                {NAV.map(([t, h]) => (
                  <li key={t}><a href={h}>{t}</a></li>
                ))}
              </ul>
            </div>

            <div className="ft-col" data-reveal="" style={{ "--i": 3 } as CSSProperties}>
              <h4>Informacje prawne</h4>
              <ul>
                {LEGAL.map(([t, h]) => (
                  <li key={t}><a href={h}>{t}</a></li>
                ))}
              </ul>
            </div>

            <div className="ft-col" data-reveal="" style={{ "--i": 4 } as CSSProperties}>
              <h4>Dane firmowe</h4>
              <div className="ft-company">
                {COMPANY.map(([k, v]) => (
                  <div className="frow" key={k}>
                    <span className="k">{k}</span>
                    <span className="v">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ft-bottom">
        <span className="cpy">
          © {year} <b>mdalakiernia</b>, Lakierowanie proszkowe. Wszelkie prawa zastrzeżone.
        </span>
        <span className="credit">
          Stworzone przez <a href="#">Avenly</a>
        </span>
      </div>
    </footer>
  );
}
