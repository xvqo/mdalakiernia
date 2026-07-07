"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";
import "./uslugi.css";

type CardSize = "wide" | "narrow" | "full";

interface Service {
  href: string;
  name: string;
  size: CardSize;
  img: string;
  alt: string;
  desc: string;
}

const SERVICES: Service[] = [
  { href: "/uslugi/malowanie-proszkowe", name: "Malowanie proszkowe", size: "wide",
    img: "/img/realizacje/malowanie/silnik-bmw.jpg", alt: "Pokrywa silnika BMW po malowaniu proszkowym",
    desc: "Trwała, równa powłoka w pełnej palecie RAL, od części motocykla po pokrywy silnika. Połysk, mat lub struktura." },
  { href: "/uslugi/regeneracja-felg", name: "Regeneracja felg", size: "narrow",
    img: "/img/realizacje/felgi/bmw-czern-cnc.jpg", alt: "Felga BMW w czerni z obróbką CNC",
    desc: "Krzywe i obtłuczone wracają jak nowe: prostowanie, oczyszczenie i świeży lakier w jednym." },
  { href: "/uslugi/zaciski", name: "Zaciski", size: "narrow",
    img: "/img/realizacje/zaciski/porsche-zolty.jpg", alt: "Żółty zacisk hamulcowy Porsche",
    desc: "Zaciski hamulcowe w mocnych kolorach, z logo lub bez. Odporne na temperaturę i lata jazdy." },
  { href: "/uslugi/piaskowanie", name: "Piaskowanie", size: "wide",
    img: "/img/realizacje/piaskowanie/felga-ford.jpg", alt: "Felga Forda po piaskowaniu, czysty metal",
    desc: "Zdzieramy rdzę, stary lakier i brud aż do czystego metalu. Idealna baza pod każdą powłokę." },
  { href: "/uslugi/ratujemy-klasyki", name: "Ratujemy klasyki", size: "wide",
    img: "/img/realizacje/klasyki/rh-zloto.jpg", alt: "Klasyczna felga RH w kolorze złota",
    desc: "Youngtimery i klasyki, od felg po detale. Przywracamy oryginalny wygląd albo tworzymy coś zupełnie nowego." },
  { href: "/uslugi/meble-loftowe", name: "Meble loftowe", size: "narrow",
    img: "/img/realizacje/meble/stolik-loft-1.jpg", alt: "Loftowy stolik ze stali malowanej proszkowo i dębu",
    desc: "Stoły, zydle i konstrukcje w stylu loft: stal malowana proszkowo łączona z litym dębem." },
  { href: "/uslugi/konstrukcje", name: "Konstrukcje", size: "full",
    img: "/img/realizacje/konstrukcje/balustrada.jpg", alt: "Stalowa balustrada malowana proszkowo",
    desc: "Balustrady, bramy, ogrodzenia i konstrukcje stalowe, wykończenie odporne na korozję i lata użytkowania." },
];

const Arrow = () => (
  <i className="ar">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  </i>
);

export function Uslugi() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="uslugi" className="svc" ref={ref}>
      <div className="svc-head" data-reveal="">
        <span className="svc-kick"><i />Zakres usług</span>
        <h2>Co <em>robimy</em></h2>
        <p className="lead">
          Obróbka i wykończenie metalu w jednym miejscu: od felg i zacisków po
          konstrukcje stalowe. Do tego meble loftowe na zamówienie.
        </p>
      </div>

      <div className="svc-grid">
        {SERVICES.map((s, i) => (
          <a key={s.name} className={`card ${s.size}`} href={s.href} data-reveal="" style={{ "--i": i } as CSSProperties}>
            <div className="cimg">
              <Image src={s.img} alt={s.alt} fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="cbody">
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <span className="more">Zobacz <Arrow /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
