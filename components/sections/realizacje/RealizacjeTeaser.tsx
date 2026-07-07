"use client";

import { useState, type CSSProperties } from "react";
import { useShaderCanvas } from "@/lib/useShaderCanvas";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { TEASER, CATS, DIMS } from "./data";
import "./teaser.css";

const lbItems = TEASER.map((t) => ({ src: t.src, title: t.title, cat: CATS[t.cat] }));

export function RealizacjeTeaser() {
  const ref = useScrollReveal<HTMLElement>();
  const shaderCanvas = useShaderCanvas();
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  return (
    <section id="realizacje" className="sc" ref={ref}>
      <div className="sc-head" data-reveal="">
        <span className="sc-kick"><i />Realizacje</span>
        <h2>Roboty, które mówią<br /><em>same za siebie</em></h2>
        <p className="lead">
          Bez ściemy i obrobionych zdjęć z internetu. Tu trafiają realne realizacje prosto z hali.
          Zobacz, co wychodzi spod naszego pistoletu.
        </p>
      </div>

      <div className="sc-mosaic">
        {TEASER.map((t, i) => (
          <button key={`${t.src}-${i}`} type="button" className="sc-tile" data-reveal=""
            style={{ "--i": i % 4 } as CSSProperties}
            aria-label={`Powiększ: ${t.title}`} onClick={() => setLbIndex(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sc-img" src={t.src} alt={t.title} loading="lazy"
              width={DIMS[t.src]?.[0]} height={DIMS[t.src]?.[1]} />
            <span className="cap"><b />{<span>{t.title}</span>}</span>
          </button>
        ))}
      </div>

      <a className="sc-cta" href="/realizacje" data-reveal="">
        <canvas ref={shaderCanvas} aria-hidden="true" suppressHydrationWarning
          data-shader="hero" data-mode="0" data-intensity="0.16" data-accent="#ff0000" />
        <span className="cta-k">Pełne portfolio</span>
        <span className="cta-h">
          Zobacz pełną galerię
          <span className="ar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </span>
      </a>

      <Lightbox items={lbItems} index={lbIndex} onClose={() => setLbIndex(null)} />
    </section>
  );
}
