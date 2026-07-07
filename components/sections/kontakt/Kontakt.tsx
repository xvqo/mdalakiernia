"use client";

import { useShaderCanvas } from "@/lib/useShaderCanvas";
import "./kontakt.css";

const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" />
  </svg>
);
const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
  </svg>
);
const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Strona Kontakt — wg claude-design (kontakt.html): kicker, „Kontakt.",
    lewa kolumna (telefony/e-mail + adres/godziny), prawa kolumna z formularzem
    (submit → mailto z gotową treścią). Żar WebGL subtelnie w tle. */
export function Kontakt() {
  const canvasRef = useShaderCanvas();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const msg = String(fd.get("msg") || "").trim();
    const subject = `Zapytanie ze strony: ${name || "kontakt"}`;
    const body = `Imię: ${name}\nTelefon: ${phone}\nE-mail: ${email}\n\nWiadomość:\n${msg}`;
    window.location.href = `mailto:mdalakiernia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="kontakt">
      <canvas ref={canvasRef} className="kt-shader" aria-hidden="true" suppressHydrationWarning
        data-shader="spray" data-variant="4" data-intensity="0.6" data-fade="1" data-speed="1" />

      <div className="kt-inner">
        <span className="kt-kicker"><b />Kontakt · Lakiernia proszkowa · Wohyń</span>
        <h1 className="kt-title">Kontakt<span className="dot">.</span></h1>

        <div className="kt2">
          <div className="kt-left">
            <div className="kt-methods">
              <a className="kt-card" href="tel:+48798913095">
                <span className="ic"><IconPhone /></span>
                <span className="tx"><span className="k">Damian</span><span className="v">+48 798 913 095</span></span>
              </a>
              <a className="kt-card" href="tel:+48503545740">
                <span className="ic"><IconPhone /></span>
                <span className="tx"><span className="k">Kamil</span><span className="v">+48 503 545 740</span></span>
              </a>
              <a className="kt-card" href="mailto:mdalakiernia@gmail.com">
                <span className="ic"><IconMail /></span>
                <span className="tx"><span className="k">E-mail</span><span className="v">mdalakiernia@gmail.com</span></span>
              </a>
            </div>

            <div className="kt-info">
              <div className="kt-block">
                <h4><IconPin />Lokalizacja</h4>
                <p><b>MDA Lakiernia</b><br />Wohyń<br />woj. lubelskie</p>
              </div>
              <div className="kt-block">
                <h4><IconClock />Godziny</h4>
                <div className="kt-hours-row"><span>Pon–Pt</span><span>8:00–17:00</span></div>
                <div className="kt-hours-row"><span>Sobota</span><span>9:00–14:00</span></div>
                <div className="kt-hours-row"><span>Niedziela</span><span>Zamknięte</span></div>
              </div>
            </div>
          </div>

          <form className="kt-form kt-right" onSubmit={onSubmit}>
            <h3>Napisz do nas</h3>
            <p className="sub">Wypełnij formularz, otworzy się Twój program pocztowy z gotową wiadomością do nas.</p>

            <div className="kt-field">
              <label htmlFor="ktName">Imię</label>
              <input id="ktName" name="name" type="text" placeholder="Jan Kowalski" required />
            </div>
            <div className="kt-row">
              <div className="kt-field">
                <label htmlFor="ktPhone">Telefon</label>
                <input id="ktPhone" name="phone" type="tel" placeholder="+48 600 000 000" />
              </div>
              <div className="kt-field">
                <label htmlFor="ktEmail">E-mail</label>
                <input id="ktEmail" name="email" type="email" placeholder="jan@email.pl" />
              </div>
            </div>
            <div className="kt-field">
              <label htmlFor="ktMsg">Wiadomość</label>
              <textarea id="ktMsg" name="msg" placeholder="Opisz krótko element i zakres: felgi, zaciski, konstrukcja, kolor RAL…" required />
            </div>
            <label className="kt-check">
              <input type="checkbox" name="consent" required />
              <span>Wyrażam zgodę na kontakt w sprawie zapytania.</span>
            </label>
            <button className="kt-submit" type="submit">
              Wyślij wiadomość <span className="ar"><IconArrow /></span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
