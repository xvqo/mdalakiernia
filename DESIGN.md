# Design

System wizualny MDA Lakiernia, wyciągnięty z poglądowego projektu w
`claude-design/` (`premium.css`, `hero-left.css`, `shader-bg.js`) i doprecyzowany
podczas migracji do Next.js. Tokeny żyją w [app/globals.css](app/globals.css).

> Kierunek: ciemny „industrial-premium" — czarna scena, biała typografia,
> czerwony żar jako akcent, animowane tło WebGL (roztopiony metal / iskry).

## Color

Strategia: **Committed/Drenched** — czerń niesie całą scenę, czerwień jest
jedynym, mocnym akcentem. Bez neutralnych „bezpieczników".

| Rola        | Hex (źródło)  | OKLCH                       | Użycie                                  |
| ----------- | ------------- | --------------------------- | --------------------------------------- |
| ink (bg)    | `#0F0F0F`     | `oklch(0.18 0 0)`           | tło całej strony (czerń sceny)          |
| txt         | `#FFFFFF`     | `oklch(1 0 0)`              | nagłówki, kluczowy tekst                |
| dim         | `#B0B0B0`     | `oklch(0.77 0 0)`           | tekst body, podpisy (kontrast ~8:1 ✓)   |
| faint       | `#707070`     | `oklch(0.53 0 0)`           | TYLKO dekoracje/aria-hidden (cue, metki) — nie treść |
| line        | `#2A2A2A`     | `oklch(0.27 0 0)`           | obramowania, separatory, hairline       |
| red (accent)| `#FF0000`     | `oklch(0.63 0.25 29)`       | CTA, akcent, dot, żar tła               |
| red-hover   | `#E00B0B`     | `oklch(0.58 0.23 28)`       | hover na przyciskach primary            |

Zasady:
- Tekst na czerwonym wypełnieniu (CTA) zawsze **biały** (efekt H-K — czerwień
  wydaje się jaśniejsza niż jest).
- `--faint` (#707070) NIE do treści czytanej — kontrast ~5:1 ledwo łapie AA dla
  drobnego tekstu. Trzymamy go do elementów dekoracyjnych.
- Żar tła (shader) to ten sam akcent — czerwień + ember `#ff..0.42..0.14`.

## Typography

Dwie rodziny z Fontshare (kontrast display/body):
- **Clash Display** (400–700) — `--disp`. Nagłówki, logo, liczby, etykiety.
  Mocny, geometryczny grotesk; nie-domyślny, pasuje do „warsztatowego" charakteru.
- **Satoshi** (400–700) — `--body`. Tekst, opisy, nawigacja.

Skala: fluid `clamp()`/`min()`, duży kontrast (hero do ~120px). Letter-spacing
nagłówków `-0.005em` (≥ −0.04em floor ✓). Tracking etykiet `.14–.28em`,
uppercase **tylko** na krótkich etykietach (≤4 słowa), nie na treści.
H1–H3: `text-wrap: balance`. Linie body ≤ ~65ch.

## Components

Konwencja Next: `components/sections/*` (sekcje), `components/ui/*` (drobne).
Łączenie klas `cn()` z `@/lib/utils`. Ikony: inline SVG (jak w źródle) lub
`lucide-react`. Sekcje interaktywne → `"use client"`.

Sygnatury marki (powtarzalne elementy):
- **Logo**: `MDA` (czerwone) + `LAKIERNIA` (białe) + czerwona kropka-dot z glow.
- **Tag-line**: czerwony dot + caps + tracking — używać **oszczędnie** (patrz szlif).
- **Przyciski**: `btn-primary` (czerwone tło, biały tekst, miękki czerwony cień),
  `btn-ghost` (obrys + transparent), radius 2px, uppercase label, strzałka z hoverem.
- **Before/After slider** (felgi), **kafle realizacji**, **karty usług** (grid 04).

## Layout

Gutter `--gutter: clamp(28px,6vw,96px)`. Hero pełnoekranowy, treść kotwiczona do
dołu (footline). Grid dla 2D, flex dla 1D. Realizacje: `repeat(auto-fit,minmax(280px,1fr))`.
Breakpointy źródła: 1024 (chowa rail), 880/860 (stack footline, chowa hero-visual),
720/560 (mobile nav/CTA).

## Motion

- **Lenis** smooth-scroll (`lerp ~0.085`).
- **Kinowe intro hero** (scroll-lock): zdjęcie warsztatu + chromowane „MDA" →
  scroll zoomuje/rozpuszcza → wyłania się hero-core. rAF-driven (nie zacina się
  na opacity 0).
- **Shader WebGL** tła: 4 klimaty (roztopiony metal / iskry / proszek / mgła),
  `mix-blend: screen` nad zdjęciem; na podstronach warianty spray/flow.
- Easing: `cubic-bezier(.2,.7,.2,1)` (ease-out, bez bounce).
- Reveal startuje z **widocznego** stanu (nie gate'ujemy treści na klasę).
- **`prefers-reduced-motion`**: shader stoi na klatce, intro/parallax/reveal off.

## Decyzje „szlifujące" (stosować przy migracji)

Materiał jest mocny; przy przepisywaniu poprawiamy te punkty (zgodnie z impeccable):

1. **Gradient na tekście** — usuwamy z nagłówków treściowych (`h1.title` itp.) na
   rzecz solidnej bieli. **Wyjątek świadomy:** chromowany/metaliczny wordmark „MDA"
   w intro i logo zostaje — to celowa sygnatura marki metalowej (połysk metalu
   niesie znaczenie), nie dekoracja.
2. **Side-stripe** (`hl-h::before`, 3px czerwony pasek z lewej) — zastępujemy
   pełnym akcentem/typografią, zamiast paska-akcentu.
3. **Eyebrow + numerki 01·/02·** — pojedynczo to głos marki; NIE powtarzać nad
   każdą sekcją. Numerki zostają tam, gdzie to realna sekwencja (proces krok-po-kroku).
4. **Kontrast `--faint`** — tylko dekoracje; treść czytana min. `--dim`.
5. **Produkcja vs podgląd** — usuwamy narzędzia deweloperskie: panel „Tweaks",
   przełącznik wariantów hero, doki shaderów, custom element `<image-slot>`
   (w Next używamy realnych zdjęć / `next/image`).
6. **Wydajność** — koniec z React+Babel z CDN; komponenty budowane przez Next.
