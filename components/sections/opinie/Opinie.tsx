"use client";

import type { CSSProperties } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";
import "./opinie.css";

interface Opinion { q: string; name: string; tag: string; date?: string }

/* Prawdziwe opinie (z claude-design/streetcred.js). */
const OPIN: Opinion[] = [
  { name: "Karol Smogorzewski", tag: "Felgi · 4. komplet", date: "rok temu",
    q: "To już czwarte felgi malowane w MDA. Wysłałem im tylko zdjęcie innej felgi w kolorze, który mi się podobał, a chłopaki idealnie odwzorowali kolor i dobrali stopień zmatowienia. Zdecydowanie polecam — jak zwykle wyszło solidnie i przepięknie!" },
  { name: "Jakub Kantarowicz", tag: "Ramy, koła, aluminium", date: "rok temu",
    q: "Malowałem u nich już masę rzeczy — ramy do motocykli, części, koła do aut — i za każdym razem robota zrobiona na tip-top. Szkiełkowanie aluminium? Petarda. Piaskowanie, malowanie proszkowe, zaplatanie i centrowanie kół — wszystko ogarnięte fachowo i z dbałością o detale. Kontakt super, terminy trzymane, jakość pierwsza klasa. 5 na 5 bez dwóch zdań. Będę wracał!" },
  { name: "Igor", tag: "Koła · ciemny fiolet", date: "2 lata temu",
    q: "Chłopaki mega dobrze wykonali robotę, kolor taki jak chciałem — ciemny fiolet, a w pełnym słońcu dodatkowo lekki brokat. Wymienili mi też łożyska w kołach i ramie, użyli dobrych marek, a nie chińskich. Dobra cena, dobrze wykonana praca, czekałem tylko dwa tygodnie. Zdecydowanie polecam, nie zawiodłem się!" },
  { name: "Dawid Chudzik", tag: "Renowacja felg", date: "2 lata temu",
    q: "Renowacja felg wykonana profesjonalnie, krótki czas oczekiwania. Właściciel miły i wykwalifikowany, potrafi doradzić i pomóc w wyborze koloru. Ceny bardzo przystępne. Współpraca to czysta przyjemność — zdecydowanie jeszcze wrócę do MDA." },
  { name: "Ewelina Wiater", tag: "Renowacja fotela", date: "2 lata temu",
    q: "Oddałam chłopakom drewniany fotel, który chciałam poddać renowacji. W ciągu jednego dnia fotel był gotowy do odbioru — farba idealnie ściągnięta i w bardzo dobrej cenie. Polecam!" },
];

const initials = (name: string) =>
  name.replace(/[^A-Za-zÀ-ž ]/g, "").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const Stars = () => (
  <div className="op-stars" aria-label="Ocena 5 na 5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.94 5.96 6.58.96-4.76 4.64 1.12 6.56L12 17.98 6.12 20.08l1.12-6.56L2.48 8.88l6.58-.96z" />
      </svg>
    ))}
  </div>
);

export function Opinie() {
  const ref = useScrollReveal<HTMLElement>();
  /* dublujemy zestaw → bezszwowa pętla taśmy */
  const cards = [...OPIN, ...OPIN];

  return (
    <section className="opinie" ref={ref}>
      <div className="opin-head" data-reveal="">
        <div>
          <h2 className="opin-h">Co mówią <em>klienci</em></h2>
          <p className="opin-lead">Prawdziwe opinie ludzi, którzy zostawili u nas felgi, ramy i nie tylko.</p>
        </div>
      </div>

      <div className="opin-stage">
        <div className="op-marq">
          <div className="op-marq-track" style={{ "--dur": "56s" } as CSSProperties}>
            {cards.map((o, i) => (
              <figure className="op-card" key={i} aria-hidden={i >= OPIN.length ? true : undefined}>
                <Stars />
                <blockquote className="op-quote">{o.q}</blockquote>
                <figcaption className="op-meta">
                  <span className="op-av">{initials(o.name)}</span>
                  <span className="op-who">
                    <b>{o.name}</b>
                    <span>{o.tag}{o.date ? ` · ${o.date}` : ""}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
