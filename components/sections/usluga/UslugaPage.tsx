"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useShaderCanvas } from "@/lib/useShaderCanvas";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { ITEMS, CATS } from "@/components/sections/realizacje/data";
import type { Usluga } from "@/lib/uslugiData";
import "./usluga.css";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function UslugaPage({ data }: { data: Usluga }) {
  const ref = useScrollReveal<HTMLElement>();
  const heroShader = useShaderCanvas();
  const lineRef = useRef<HTMLDivElement>(null);
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  // proces — wypełnienie osi + kropka sterowane scrollem, wejście kroków przez IntersectionObserver
  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const steps = Array.from(line.querySelectorAll<HTMLElement>(".usl-lstep"));

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = line.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const prog = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / (r.height || 1)));
      line.style.setProperty("--prog", prog.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries, obs) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); } }),
        { rootMargin: "0px 0px -22% 0px", threshold: 0.15 },
      );
      steps.forEach((s) => io!.observe(s));
    } else {
      steps.forEach((s) => s.classList.add("is-in"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  const work = ITEMS.filter((i) => i.cat === data.cat);
  const lbItems = work.map((i) => ({ src: i.src, title: i.title, cat: CATS[i.cat] }));

  return (
    <section className="usl" ref={ref}>
      {/* HERO */}
      <header className="usl-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="usl-hero-bg" src={data.hero} alt={data.heroAlt} />
        <canvas className="usl-hero-shader" ref={heroShader} aria-hidden="true" suppressHydrationWarning
          data-shader="spray" data-variant="4" data-intensity="0.6" data-fade="1" data-speed="1" />
        <div className="usl-hero-veil" />
        <div className="usl-hero-inner">
          <span className="usl-kick" data-reveal=""><i />{data.kicker}</span>
          <h1 className="usl-h">
            <span className="l1" data-reveal="">{data.title1}</span>
            <span className="l2" data-reveal="">{data.title2}<span className="dot">.</span></span>
          </h1>
          <p className="usl-intro" data-reveal="">{data.intro}</p>
          <div className="usl-actions" data-reveal="">
            <a className="usl-btn usl-btn-primary" href="/kontakt">Wyceń projekt <span className="ar"><Arrow /></span></a>
            <a className="usl-btn usl-btn-ghost" href="tel:+48798913095">Zadzwoń</a>
          </div>
          <dl className="usl-hero-meta" data-reveal="">
            <div><dt>Warsztat</dt><dd>Wohyń, woj. lubelskie</dd></div>
            <div><dt>Wycena</dt><dd>szybka i konkretna</dd></div>
            <div><dt>Kontakt</dt><dd>+48 798 913 095</dd></div>
          </dl>
        </div>
        <div className="usl-cue" aria-hidden="true"><span>Przewiń</span><span className="bar" /></div>
      </header>

      {/* PROCES — linia proszkowania */}
      <div className="usl-proc">
        <div className="usl-sec-head" data-reveal="">
          <span className="usl-kick2"><i />Jak to robimy</span>
          <h2>Element krok po kroku przez <em>linię</em></h2>
        </div>
        <div className="usl-line" ref={lineRef}>
          <span className="usl-rail-fill" aria-hidden="true" />
          <span className="usl-rail-spark" aria-hidden="true" />
          <ol className="usl-line-steps">
            {data.process.map((s) => (
              <li className="usl-lstep" key={s.n}>
                <span className="usl-dot" aria-hidden="true" />
                <span className="usl-branch" aria-hidden="true" />
                <article className="usl-lcard">
                  <span className="usl-num" aria-hidden="true">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* CO ZYSKUJESZ */}
      <div className="usl-gain">
        <div className="usl-sec-head" data-reveal="">
          <span className="usl-kick2"><i />Co zyskujesz</span>
          <h2>Dlaczego <em>warto</em></h2>
        </div>
        <div className="usl-gain-rows">
          {data.benefits.map((b, i) => (
            <div className="ug-row" key={b.title} data-reveal="" style={{ "--i": i } as CSSProperties}>
              <h3><i className="ug-mark" aria-hidden="true" />{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* REALIZACJE TEJ USŁUGI */}
      {work.length > 0 && (
        <div className="usl-work">
          <div className="usl-sec-head usl-work-head" data-reveal="">
            <div>
              <span className="usl-kick2"><i />Realizacje</span>
              <h2>Roboty z tej usługi</h2>
            </div>
            <a className="usl-work-link" href={`/realizacje#${data.cat}`}>Cała galeria <span className="ar"><Arrow /></span></a>
          </div>
          <div className="usl-work-grid">
            {work.map((it, i) => (
              <button key={`${it.src}-${i}`} type="button" className="usl-cell" data-reveal=""
                style={{ "--i": i % 4 } as CSSProperties} aria-label={`Powiększ: ${it.title}`} onClick={() => setLbIndex(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt={it.title} loading="lazy" />
                <span className="usl-cell-cap"><b />{it.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <Lightbox items={lbItems} index={lbIndex} onClose={() => setLbIndex(null)} />
    </section>
  );
}
