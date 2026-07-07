# components/ui

Małe, wielokrotnego użytku elementy z Claude Design: przyciski, karty, badge,
inputy, akordeon itp.

Jeden komponent = jeden plik, np. `button.tsx`, `card.tsx`.

Importuj aliasem `@`:

```tsx
import { Button } from "@/components/ui/button";
```

Jeśli komponent używa `cn(...)`, helper jest już gotowy w `@/lib/utils`.
Ikony: `lucide-react` jest zainstalowane (`import { ArrowRight } from "lucide-react"`).
