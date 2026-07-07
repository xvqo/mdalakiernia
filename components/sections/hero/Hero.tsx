import "./hero.css";

const ArrowR = () => (
  <svg className="ar" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);

const TICKER = ["Felgi", "Zaciski", "Karoseria", "Konstrukcje", "Piaskowanie", "Klasyki", "Meble loftowe", "RAL"];

/** Hero MDA — typograficzny: badge, wielki nagłówek, pod nim opis rozciągnięty
    do przycisków. Content u dołu sekcji, ticker usług, reduced-motion safe. */
export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-photo" src="/img/hero.jpg" alt="" />
        <div className="hero-ember" />
        <div className="hero-scrim" />
      </div>

      <div className="hero-inner">
        <span className="hero-badge"><i />Lakiernia proszkowa · Wohyń</span>

        <h1 className="hero-h1">Lakier, który <em>nie schodzi po pierwszym sezonie.</em></h1>

        <div className="hero-row">
          <p className="hero-lead">
            Felgi, zaciski, karoseria i konstrukcje stalowe. Pełna paleta RAL: połysk, mat albo struktura, dobrane pod Twój element.
          </p>
          <div className="hero-cta">
            <a className="btn-primary" href="/kontakt">Wyceń projekt <ArrowR /></a>
            <a className="btn-ghost" href="/realizacje">Zobacz realizacje</a>
          </div>
        </div>
      </div>

      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-row">
          {[0, 1].map((half) => (
            <div className="hero-ticker-set" key={half}>
              {TICKER.concat(TICKER).map((t, i) => (
                <span key={i}>{t}<i className="d" /></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
