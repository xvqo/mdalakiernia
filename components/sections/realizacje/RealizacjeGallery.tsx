"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useShaderCanvas } from "@/lib/useShaderCanvas";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { ITEMS, FILTERS, CATS, type Cat } from "./data";
import "./gallery.css";

type Lenis = { scrollTo: (target: HTMLElement | number, opts?: { offset?: number; duration?: number }) => void };

export function RealizacjeGallery() {
  const ref = useScrollReveal<HTMLElement>();
  const shaderCanvas = useShaderCanvas();
  const filtersRef = useRef<HTMLDivElement>(null);
  const [activeCat, setActiveCat] = useState<"all" | Cat>("all");
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  // wybór kategorii → płynne przejście na górę galerii (pasek filtrów ląduje
  // pod topbarem). Lenis dla gładkości, fallback window.scrollTo, instant przy reduced-motion.
  const selectCat = (cat: "all" | Cat) => {
    setActiveCat(cat);
    const el = filtersRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis && !reduce) {
      lenis.scrollTo(el, { offset: -96, duration: 0.8 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    }
  };

  // pre-filtr z adresu (np. /realizacje#zaciski) + reakcja na zmianę hasha
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent((location.hash || "").replace("#", "")).trim();
      if (h && FILTERS.some((f) => f.cat === h)) setActiveCat(h as Cat);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const visible = useMemo(
    () => (activeCat === "all" ? ITEMS : ITEMS.filter((i) => i.cat === activeCat)),
    [activeCat],
  );
  const lbItems = useMemo(() => visible.map((i) => ({ src: i.src, title: i.title, cat: CATS[i.cat] })), [visible]);

  return (
    <section className="rz" ref={ref}>
      <div className="rz-hero">
        <canvas ref={shaderCanvas} aria-hidden="true" suppressHydrationWarning
          data-shader="hero" data-mode="3" data-intensity="0.14" data-speed="1.4"
          data-accent="#ff0000" data-cx="0.5" data-cy="0.42" />
        <div className="rz-hero-inner">
          <div className="rz-meta" data-reveal="">
            <i /><span>Lakiernia proszkowa · Wohyń</span>
          </div>
          <h1 className="rz-h" data-reveal="">
            <span className="l1">Nasze</span>
            <span className="l2">realizacje<span className="dot">.</span></span>
          </h1>
          <p className="rz-state" data-reveal="">
            Felgi, zaciski, elementy po piaskowaniu i konstrukcje stalowe. Zobacz efekty naszego
            lakierowania proszkowego. Filtruj po kategorii i powiększ dowolne zdjęcie.
          </p>
        </div>
      </div>

      <div className="rz-section">
        <div className="rz-filters" role="group" aria-label="Filtruj realizacje" ref={filtersRef}>
          {FILTERS.map((f) => (
            <button key={f.cat} type="button" className={activeCat === f.cat ? "on" : ""}
              aria-pressed={activeCat === f.cat} onClick={() => selectCat(f.cat)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className={`rz-grid ${activeCat === "all" ? "masonry" : "rows"}`}>
          {visible.map((it, i) => (
            <button key={`${it.src}-${i}`} type="button" className="rz-cell" data-reveal=""
              aria-label={`Powiększ: ${it.title}`} onClick={() => setLbIndex(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="rz-img" src={it.src} alt={it.title} loading="lazy" />
              <span className="rz-cap"><span className="t">{it.title}</span><span className="c">{CATS[it.cat]}</span></span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox items={lbItems} index={lbIndex} onClose={() => setLbIndex(null)} />
    </section>
  );
}
