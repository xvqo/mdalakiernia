"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";
import "./faq.css";

const QA: [string, string][] = [
  [
    "Jakie elementy lakierujecie proszkowo?",
    "Felgi, elementy karoserii, ramy, bramy, balustrady oraz konstrukcje stalowe i aluminiowe. Jeśli nie masz pewności, wyślij zdjęcie, ocenimy.",
  ],
  [
    "Czy przygotowujecie powierzchnię przed lakierem?",
    "Tak. Elementy piaskujemy i dokładnie oczyszczamy, żeby powłoka równo się związała i trzymała latami.",
  ],
  [
    "Jakie kolory i wykończenia są dostępne?",
    "Pełna paleta RAL oraz wykończenia: połysk, mat i struktura. Dobierzemy kolor pod Twój projekt.",
  ],
  [
    "Czy regenerujecie felgi?",
    "Tak: prostowanie, oczyszczenie i ponowne lakierowanie. Felgi wracają do stanu jak nowe.",
  ],
  [
    "Jak wygląda wycena i termin?",
    "Prześlij zdjęcia elementów lub zadzwoń. Odpowiemy z wyceną i konkretnym terminem realizacji.",
  ],
];

const Arrow = () => (
  <span className="ar">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  </span>
);

export function Faq() {
  const ref = useScrollReveal<HTMLElement>();
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);

  /* Rezerwuje stałą wysokość listy, żeby rozwijanie odpowiedzi nie przesuwało
     treści poniżej (wierne odwzorowanie measureFaq z reference streetcred.js). */
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".faq-item"));
    if (!items.length) return;

    list.style.minHeight = "";
    list.classList.add("measuring");
    const prevOpen = items.map((it) => it.classList.contains("open"));
    let max = 0;
    items.forEach((it) => {
      items.forEach((x) => x.classList.remove("open"));
      it.classList.add("open");
      if (list.offsetHeight > max) max = list.offsetHeight;
    });
    items.forEach((it, i) => it.classList.toggle("open", prevOpen[i]));
    list.classList.remove("measuring");
    list.style.minHeight = `${max}px`;
  }, []);

  useEffect(() => {
    measure();
    if (document.fonts?.ready) document.fonts.ready.then(measure);
    let t: ReturnType<typeof setTimeout>;
    // Na mobile chowanie/pokazywanie paska adresu przy scrollu zmienia tylko
    // wysokość okna i wywołuje "resize" — pomijamy to, bo remeasure przełączałby
    // klasy .open i rozwinięte odpowiedzi by „skakały". Mierzymy ponownie tylko
    // przy realnej zmianie szerokości (obrót ekranu, zmiana rozmiaru okna).
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(measure, 160);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, [measure]);

  return (
    <section id="faq" className="faqsec" ref={ref}>
      <div className="faq">
        <div className="faq-head" data-reveal="">
          <h2 className="faq-h">Najczęstsze <em>pytania</em></h2>
          <p className="faq-lead">
            Nie ma tu Twojego pytania? Napisz lub zadzwoń, doradzimy i wycenimy bez zobowiązań.
          </p>
          <a className="faq-cta" href="/kontakt">Zadaj pytanie <Arrow /></a>
        </div>

        <div className="faq-list" ref={listRef}>
          {QA.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className={`faq-item${isOpen ? " open" : ""}`} data-reveal="" style={{ "--i": i } as CSSProperties}>
                <button
                  className="faq-q"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{q}</span>
                  <span className="faq-ic" aria-hidden="true" />
                </button>
                <div className="faq-a">
                  <p>{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
