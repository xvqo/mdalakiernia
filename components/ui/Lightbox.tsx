"use client";

import { useCallback, useEffect, useState } from "react";
import "./lightbox.css";

export interface LightboxItem {
  src: string;
  title?: string;
  cat?: string;
}

interface LenisLike { stop: () => void; start: () => void }

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/** Lightbox sterowany przez `index` (number = otwórz na tym indeksie, null = zamknięte). */
export function Lightbox({ items, index, onClose }: { items: LightboxItem[]; index: number | null; onClose: () => void }) {
  const [cur, setCur] = useState(0);
  const open = index !== null;

  useEffect(() => { if (index !== null) setCur(index); }, [index]);

  const go = useCallback((d: number) => {
    setCur((c) => (c + d + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  if (!open) return null;
  const it = items[cur];

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Podgląd realizacji"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <button className="lb-close" onClick={onClose} aria-label="Zamknij">
        <Icon d="M18 6 6 18M6 6l12 12" />
      </button>
      <div className="lb-count">{cur + 1} / {items.length}</div>
      {items.length > 1 && (
        <button className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Poprzednie zdjęcie">
          <Icon d="M15 18l-6-6 6-6" />
        </button>
      )}
      <div className="lb-stage" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={cur} className="lb-img" src={it.src} alt={it.title || "Realizacja"} />
      </div>
      {items.length > 1 && (
        <button className="lb-nav lb-next" onClick={() => go(1)} aria-label="Następne zdjęcie">
          <Icon d="M9 18l6-6-6-6" />
        </button>
      )}
      <div className="lb-cap">{it.cat && <b>·</b>}{it.title}</div>
    </div>
  );
}
