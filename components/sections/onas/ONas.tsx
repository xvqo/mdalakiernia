"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useShaderCanvas } from "@/lib/useShaderCanvas";
import { useScrollReveal } from "@/lib/useScrollReveal";
import "./onas.css";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

const STEPS: { no: string; title: string; text: string }[] = [
  { no: "01", title: "Przygotowanie i demontaż",
    text: "Ocena elementu, demontaż zbędnych części i odtłuszczenie powierzchni. Zanim cokolwiek pomalujemy, element musi być idealnie czysty." },
  { no: "02", title: "Obróbka strumieniowo-ścierna",
    text: "Piaskowanie usuwa rdzę, starą powłokę i zanieczyszczenia. Zostaje czysty, jednolity profil, równa baza pod proszek." },
  { no: "03", title: "Aplikacja proszku",
    text: "Równomierny natrysk elektrostatyczny w wybranym kolorze RAL i wykończeniu: połysk, mat lub struktura. Pełne pokrycie każdego załomu." },
  { no: "04", title: "Wypał w piecu",
    text: "Polimeryzacja w wysokiej temperaturze. To ten etap topi proszek w gładką, twardą i odporną powłokę, która trzyma się latami." },
  { no: "05", title: "Kontrola i wydanie",
    text: "Sprawdzamy grubość, przyczepność i wygląd powłoki. Element wraca do Ciebie dopiero, gdy jest dokładnie tak, jak ma być." },
];

const VALUES: { no: string; title: string; text: string }[] = [
  { no: "01", title: "Trwałość powłoki", text: "Powłoka proszkowa odporna na UV, korozję i ścieranie. Robimy ją tak, żeby trzymała się latami, a nie do pierwszej zimy." },
  { no: "02", title: "Przygotowanie to podstawa", text: "Piaskowanie, odtłuszczanie i przygotowanie chemiczne powierzchni. To tu rozstrzyga się, czy lakier przylgnie i utrzyma się na lata." },
  { no: "03", title: "Kontrola każdej powłoki", text: "Grubość, przyczepność i wygląd sprawdzamy przed wydaniem elementu. Nic nie wychodzi z lakierni, dopóki nie jest jak należy." },
  { no: "04", title: "Lokalna, rodzinna firma", text: "Jesteśmy z Wohynia. Bezpośredni kontakt, krótkie terminy i odpowiedzialność za to, co wychodzi spod naszej ręki." },
];

export function ONas() {
  const ref = useScrollReveal<HTMLDivElement>();
  const heroShader = useShaderCanvas();
  const heroRef = useRef<HTMLElement>(null);
  const heroInner = useRef<HTMLDivElement>(null);
  const procPin = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  // hero gaśnie na scroll + proces (scroll-lock deck)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mqMobile = window.matchMedia("(max-width: 860px)");
    let raf = 0;

    const frame = () => {
      const vh = window.innerHeight || 1;

      const hero = heroRef.current, hi = heroInner.current;
      if (hero && hi) {
        const h = hero.offsetHeight || vh;
        const scrolled = Math.max(0, -hero.getBoundingClientRect().top);
        const p = Math.min(1, scrolled / (h * 0.85));
        hi.style.opacity = (1 - p * 0.92).toFixed(3);
        hi.style.transform = `translate3d(0, ${(p * 90).toFixed(1)}px, 0)`;
      }

      const pin = procPin.current, deck = deckRef.current;
      if (pin && deck) {
        const cards = Array.from(deck.querySelectorAll<HTMLElement>(".o-dcard"));
        if (mqMobile.matches) {
          cards.forEach((c) => { c.style.transform = ""; c.style.opacity = ""; c.style.zIndex = ""; });
        } else if (cards.length) {
          const N = cards.length;
          const total = pin.offsetHeight - vh;
          const p = total > 0 ? clamp(-pin.getBoundingClientRect().top / total, 0, 1) : 0;
          const active = p * (N - 1);
          const step = (cards[0].offsetHeight || 320) + 26;
          cards.forEach((c, i) => {
            const rel = i - active;
            const ar = Math.abs(rel);
            const off = rel * step;
            const scale = 1 - Math.min(ar, 1) * 0.08;
            const op = clamp(1 - ar * 0.78, 0, 1);
            c.style.transform = `translate(-50%, calc(-50% + ${off.toFixed(1)}px)) scale(${scale.toFixed(4)})`;
            c.style.opacity = op.toFixed(3);
            c.style.zIndex = String(100 - Math.round(ar * 10));
          });
        }
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="onas" ref={ref}>
      {/* HERO — wyśrodkowane (jak claude-design) */}
      <header className="o-uhero" ref={heroRef}>
        <canvas className="o-hero-shader" ref={heroShader} aria-hidden="true" suppressHydrationWarning
          data-shader="hero" data-mode="3" data-intensity="0.14" data-speed="1.4"
          data-accent="#ff0000" data-cx="0.5" data-cy="0.42" />
        <div className="o-uhero-inner" ref={heroInner}>
          <span className="o-ukick">O firmie · Lakiernia proszkowa · Wohyń</span>
          <h1 className="o-hl"><span className="l1">O</span><span className="l2">MDA<span className="dot">.</span></span></h1>
          <p className="o-hlstate">
            Trwałe, równe powłoki i precyzyjne przygotowanie powierzchni. Bez nadętego języka, po prostu lakier, który trzyma się latami.
          </p>
        </div>
      </header>

      {/* HISTORIA — split tekst | foto */}
      <section className="o-sec o-wrap o-story">
        <div className="o-about" data-reveal="">
          <div className="o-about-copy">
            <span className="o-kick"><i />Kim jesteśmy</span>
            <h2>O <em>MDA</em></h2>
            <p className="o-lead">
              Powstaliśmy w 2023 roku z prostej obserwacji: o trwałości powłoki proszkowej nie decyduje kolor z katalogu,
              tylko to, co dzieje się przed malowaniem. Najwięcej usterek ma początek w pominiętym przygotowaniu powierzchni.
            </p>
            <p className="o-body">
              W MDA robimy trzy rzeczy i robimy je porządnie: przygotowujemy powierzchnię, nakładamy powłokę proszkową
              i sprawdzamy każdy element przed wydaniem. Bez obietnic bez pokrycia, po prostu równy, trwały lakier.
            </p>
          </div>
          <div className="o-about-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="o-about-main" src="/img/realizacje/malowanie/silnik-bmw.jpg" alt="Pokrywa silnika BMW po malowaniu proszkowym" loading="lazy" />
            <span className="o-tag">Wohyń · od 2023</span>
          </div>
        </div>
      </section>

      {/* PROCES — scroll-lock deck */}
      <section className="o-proc">
        <div className="o-proc-inner">
          <aside className="o-proc-cap" data-reveal="">
            <span className="o-kick"><i />Jak pracujemy</span>
            <h2>Od surowego elementu do <em>trwałej powłoki</em></h2>
            <p className="o-lead">
              Pięć etapów, których nie skracamy. Każdy element przechodzi tę samą drogę, od przygotowania po kontrolę przed wydaniem.
            </p>
          </aside>
          <div className="o-proc-track" ref={procPin}>
            <div className="o-proc-stage">
              <div className="o-deck" ref={deckRef}>
                {STEPS.map((s) => (
                  <article className="o-dcard" key={s.no}>
                    <span className="o-dno" aria-hidden="true">{s.no}</span>
                    <div className="o-dtext">
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WARTOŚCI */}
      <section className="o-sec o-wrap">
        <div className="o-sec-head" data-reveal="">
          <h2>Cztery rzeczy, na których <em>nie idziemy na skróty</em></h2>
          <p className="o-lead">
            Powłoka jest tak dobra, jak przygotowanie pod nią. Dlatego każdy etap traktujemy jak część wyniku końcowego, nie jak formalność.
          </p>
        </div>
        <div className="o-vgrid">
          {VALUES.map((v, i) => (
            <article className="o-vcard" key={v.no} data-reveal="" style={{ "--i": i } as CSSProperties}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
