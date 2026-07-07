"use client";

import { useEffect, useRef } from "react";

/**
 * Reveal-on-scroll bezpieczny dla SSR i czytników:
 * treść jest WIDOCZNA domyślnie (data-reveal=""), więc bez JS / na ukrytej
 * karcie / w headless render nic nie znika. Dopiero po hydracji elementy poza
 * ekranem dostają stan "pending" (ukryte bez animacji) i animują się do "in"
 * przy wejściu w viewport. Respektuje prefers-reduced-motion.
 *
 * Użycie: dodaj ref do kontenera i `data-reveal=""` na elementach do odsłonięcia.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-reveal", "in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    items.forEach((it) => {
      const r = it.getBoundingClientRect();
      const inView = r.top < window.innerHeight * 0.92 && r.bottom > 0;
      // Widoczne na wejściu (np. po nawigacji SPA) zostawiamy w stanie domyślnym
      // (widoczne, bez animacji) — inaczej „skakały" bo animacja wchodziła od 0.
      // Animujemy tylko to, co jest poza ekranem i wjeżdża przy scrollu.
      if (inView) return;
      it.setAttribute("data-reveal", "pending");
      io.observe(it);
    });

    return () => io.disconnect();
  }, []);

  return ref;
}
