# MDA Lakiernia — strona

Strona-wizytówka i portfolio lakierni proszkowej MDA (Wohyń).
Stack: **Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4**.

Estetyka: ciemny „industrial-premium" — czarna scena, biała typografia
(Clash Display + Satoshi), czerwony żar jako akcent, animowane tło WebGL.
Pełny system wizualny: [DESIGN.md](DESIGN.md). Strategia i grupa docelowa:
[PRODUCT.md](PRODUCT.md).

## Szybki start

```bash
npm install
npm run dev
```

→ http://localhost:3000

## Status migracji

Projekt powstaje przez **przepisywanie** poglądowego designu z `claude-design/`
(statyczne HTML/CSS/JS) na komponenty React/Next, sekcja po sekcji, z jednoczesnym
szlifem (patrz „Decyzje szlifujące" w [DESIGN.md](DESIGN.md)).

| Sekcja / strona            | Źródło w `claude-design/`            | Status        |
| -------------------------- | ------------------------------------ | ------------- |
| Hero (intro + topbar)      | `index.html`, `premium.css`, `hero-app.jsx`, `shader-bg.js` | 🔧 w toku |
| Usługi (grid)              | `uslugi.js` + `uslugi.css`           | ⬜ do zrobienia |
| Realizacje                 | `realizacje.html` + `realizacje.css` | ⬜ |
| Opinie / streetcred        | `streetcred.*`, `opinie.css`         | ⬜ |
| Stopka                     | `footer.js` + `footer.css`           | ⬜ |
| Podstrony usług            | `uslugi/*.html` + `usluga.css`       | ⬜ |
| O nas / Kontakt            | `o-nas.*`, `kontakt.*`               | ⬜ |

## Struktura

```
.
├── app/
│   ├── layout.tsx        # root layout, fonty, metadata
│   ├── page.tsx          # strona główna — składanie sekcji
│   └── globals.css       # Tailwind v4 + tokeny marki (dark theme) + fonty
├── components/
│   ├── sections/         # sekcje strony (Hero, Uslugi, ...)
│   └── ui/               # drobne, wielokrotne elementy
├── lib/
│   ├── utils.ts          # cn() — łączenie klas
│   └── heroShader.ts     # port shadera WebGL (żar tła hero)
├── public/
│   └── img/              # zdjęcia realizacji (przeniesione z claude-design/img)
├── claude-design/        # 📦 ŹRÓDŁO poglądowe (do migracji) — nie deployujemy
├── PRODUCT.md            # kontekst strategiczny (impeccable)
└── DESIGN.md             # system wizualny (impeccable)
```

## Zasady pracy (impeccable)

- **Tokeny, nie hex w komponentach.** Kolory/fonty bierzemy z `globals.css`
  (CSS variables: `--ink`, `--txt`, `--dim`, `--red`, `--line`, `--disp`, `--body`).
- **Szlifujemy przy przepisywaniu** — nie kopiujemy 1:1 błędów (gradient-text na
  treści, side-stripe, nadmiar eyebrow/numerków, słaby kontrast). Szczegóły w DESIGN.md.
- **Narzędzia deweloperskie nie wchodzą do produkcji** — panel „Tweaks",
  przełącznik wariantów hero, doki shaderów, `<image-slot>` (zamiast niego realne
  zdjęcia / `next/image`).
- **Motion respektuje `prefers-reduced-motion`** — każda animacja ma wariant „off".
- Komponenty interaktywne (stan, WebGL, scroll) oznaczamy `"use client"`.

## Uwaga o `claude-design/`

To folder **roboczy/źródłowy** (podgląd). Zawiera też śmieci do sprzątnięcia:
duplikaty `… (1)`, oraz 3 pliki `.html` w katalogu głównym, które są w
rzeczywistości zdjęciami JPG z błędnym rozszerzeniem (prawdziwe podstrony usług
są w `claude-design/uslugi/`). Folder można usunąć po zakończeniu migracji.

## Tailwind v4

Konfiguracja jest w CSS (`@theme` w `globals.css`), nie w `tailwind.config.js`.
