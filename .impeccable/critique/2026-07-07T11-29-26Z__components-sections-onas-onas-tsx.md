---
target: o-nas hero / page
total_score: 29
p0_count: 0
p1_count: 2
timestamp: 2026-07-07T11-29-26Z
slug: components-sections-onas-onas-tsx
---
## Design Health Score — /o-nas

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Hover/active states fine; process deck advances visibly. |
| 2 | Match System / Real World | 4 | Plain Polish workshop language, natural order. |
| 3 | User Control and Freedom | 2 | Scroll-locked process (560vh sticky, 5 cards) hijacks scroll with no skip/exit. |
| 4 | Consistency and Standards | 3 | Tokens consistent, but a kicker sits above every section (scaffolding). |
| 5 | Error Prevention | 3 | n/a — no destructive actions on this page. |
| 6 | Recognition Rather Than Recall | 3 | Clear nav + labels; nothing to memorize. |
| 7 | Flexibility and Efficiency | 2 | Long forced scroll through process; no in-page anchors/skip. |
| 8 | Aesthetic and Minimalist Design | 3 | Strong dark system; repeated kickers + infinite pulse add scaffold noise. |
| 9 | Error Recovery | 3 | n/a on this page. |
| 10 | Help and Documentation | 3 | Contact reachable throughout; no in-page help needed. |
| **Total** | | **29/40** | **Good** |

## Anti-Patterns Verdict

**LLM assessment:** Not obviously AI-made — the dark industrial palette, committed red accent, and WebGL ember are a genuine POV that passes the brand slop test. But two AI-grammar tells survive: (1) a tracked-caps kicker with a pulsing red dot above *every* section, and (2) a scroll-jacked process deck. DESIGN.md itself warns against eyebrow repetition; the page doesn't follow its own rule.

**Deterministic scan:** `detect.mjs` clean (`[]`, exit 0) across onas, realizacje, and contact surfaces. No detector-caught slop (no gradient text, side-stripes, over-round radii, ghost-card shadows).

**Visual overlays:** Not available — no browser-automation tool is exposed in this session. Review is source + detector only; treat pixel-level judgments (exact hero emptiness, live spacing) as unverified.

## Overall Impression

Solid, on-brand, and technically sharp — the shader-before-hydration work makes it feel premium and instant. The biggest opportunity is *editing*: the page repeats brand grammar (kicker on every section) and leans on a scroll-lock that costs user control for a page whose whole job is a fast path to contact.

## What's Working

1. **Committed dark palette with real voice.** Near-black scene, white type, single red accent + ember shader. High body contrast (`--dim` #b0b0b0 ≈ 8:1). This is Committed/Drenched done right, not beige-safe.
2. **Clean hero→section transition (just fixed).** Hero dissolves fully into `--ink`; no hard seam. The 62vh framing matches Realizacje for cross-page consistency.
3. **Motion craft + a11y hygiene.** Default-visible reveals (won't ship blank on headless), `prefers-reduced-motion` freezes shader/deck, descriptive alt text ("Pokrywa silnika BMW…"), aria-hidden canvases.

## Priority Issues

- **[P1] Kicker above every section (AI scaffolding).** Hero `o-ukick` + three `o-kick` ("Kim jesteśmy", "Jak pracujemy", "Dlaczego my"), each caps+tracking with a pulsing red dot. This is the exact "tiny uppercase tracked eyebrow above every section" ban, and DESIGN.md explicitly says use the tagline *sparingly*, not as section grammar.
  - **Why it matters:** It reads as template rhythm and dilutes the one place the red-dot label should feel deliberate. Repetition is the tell, not the label.
  - **Fix:** Keep it on at most one section as a deliberate signature; replace the others with a different cadence (a lead-in sentence, a number only where it's a real sequence, or nothing). Let the h2 carry the section.
  - **Suggested command:** `$impeccable typeset`

- **[P1] Scroll-jacked process deck.** `.o-proc-track { height: 560vh }` with a sticky stage means ~5.6 screen-heights of forced scrolling to page through 5 cards, and no way to skip.
  - **Why it matters:** Scroll-hijacking fights the user's own scroll and slows the primary goal (reach contact). Over one screen-height per card is a lot of committed scroll on desktop.
  - **Fix:** Cut the track to ~250–320vh (tighter card cadence), or drop the pin for a normal stacked/stepped reveal. Keep the mobile static fallback you already have.
  - **Suggested command:** `$impeccable animate` (or `$impeccable distill`)

- **[P2] Hero display size far over ceiling.** `.o-hl` maxes at `clamp(46px, 8vw, 210px)` = ~13rem, vs the 6rem display ceiling. For a 5-character "O MDA." it's shouting into empty space, especially with the now-subtle 0.14 mist behind it.
  - **Why it matters:** Extreme size + near-empty background can read as loud rather than confident; the fold carries little info density.
  - **Fix:** Cap around 8–10rem (`clamp(46px, 8vw, ~150px)`), or add a small supporting element to the fold. (Note: this mirrors Realizacje by design — decide if both should come down together.)
  - **Suggested command:** `$impeccable typeset`

- **[P2] No fast path through the page for efficiency.** Between the tall hero, the 560vh process, and full-height sections, a returning/power visitor scrolls a long way with no anchors or "jump to contact."
  - **Why it matters:** The stated conversion goal is contact/quote; the layout optimizes for cinematic pacing over speed.
  - **Fix:** A persistent contact affordance (sticky CTA or topbar "Wyceń") and/or tightening the process length.
  - **Suggested command:** `$impeccable adapt`

- **[P3] Infinite pulse on every kicker dot.** `o-pulse` runs forever on each section's red dot. Multiplied across sections it's low-grade ambient motion competing with the shader.
  - **Fix:** Limit to one instance, or drop the infinite loop. (Already off under reduced-motion.)
  - **Suggested command:** `$impeccable quieter`

## Persona Red Flags

**Jordan (First-Timer):** Hits the process section and the page "won't scroll normally" — the pinned 560vh deck can read as broken before they realize cards are advancing. No cue that it's a controlled sequence.

**Casey (Distracted Mobile):** Well served — process collapses to a static stack, hero title clamps to 46px (no overflow), contact links are `tel:`/`mailto:`. Main gap: no persistent bottom-thumb CTA to jump to a quote mid-scroll.

**Riley (Stress Tester):** Refresh mid-process recovers (rAF recomputes from scroll position). Nothing obviously breaks. The one soft spot is the scroll-lock feeling different from every other section's normal scroll — an inconsistency between similar interactions.

## Minor Observations

- The now-subtle mist (mode 3, 0.14) may leave the O nas fold feeling darker/emptier than the old strong spray — worth an eyeball check against the huge title.
- Value cards (`.o-vcard`) use a top border + short red top-tick — tasteful, not a side-stripe; keep.
- Removing the 01/02 section numbers was the right call; the process 01–05 stays because it's a real sequence.

## Questions to Consider

- If the kicker appeared on exactly one section, which section earns it?
- Does the process need to hijack scroll to land, or would a tighter stacked reveal read as more confident?
- Should "O MDA." share the fold with anything, or is the emptiness the statement?
