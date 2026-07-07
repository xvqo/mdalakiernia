# components/sections

Całe sekcje strony z Claude Design: hero, features, pricing, FAQ, footer itp.

Jedna sekcja = jeden plik, np. `hero.tsx`, `features.tsx`.

Składasz z nich stronę w `app/page.tsx`:

```tsx
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
    </main>
  );
}
```

Jeśli komponent z Claude ma `"use client"` na górze (stan, onClick, hooki) —
zostaw to. Sekcje czysto statyczne mogą zostać server components (bez tej linii).
