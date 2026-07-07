# claude-design/  ← WRZUTNIA

Wrzuć tutaj **wszystko** z Claude Design w dowolnej formie i kolejności:
pojedyncze komponenty, całe sekcje, cały plik strony, obrazki, kawałki kodu,
notatki — co tylko masz. Nie musisz nic układać ani nazywać „ładnie".

To jest **folder poglądowy / źródłowy**. Nic stąd nie ląduje automatycznie na
stronie — to wersja robocza, którą wspólnie oszlifujemy.

## Jak to działa

1. Wrzucasz pliki tutaj (może być bałagan — to ok).
2. Mówisz mi „gotowe" / „przeanalizuj".
3. Ja:
   - przeglądam wszystko, opisuję co jest (sekcje, komponenty, paleta, fonty),
   - wskazuję co działa, a co poprawić (kontrast, hierarchia, „AI slop", responsywność),
   - proponuję plan szlifowania.
4. Razem przenosimy dopracowane rzeczy do właściwej struktury:
   - drobne elementy → `components/ui/`
   - sekcje → `components/sections/`
   - obrazki/logo → `public/`
   - składanie strony → `app/page.tsx`

## Wskazówki (opcjonalne, nie musisz)

- Każdy plik z kodem najlepiej z rozszerzeniem `.tsx` (albo `.jsx`) — ale jak
  wrzucisz `.txt` czy wklejkę, też dam radę.
- Obrazki: po prostu wrzuć tu (np. `hero.png`, `logo.svg`).
- Nie martw się o importy, `"use client"`, aliasy — to ogarniemy przy przenoszeniu.

> Ten folder można później usunąć — to tylko materiał roboczy.
