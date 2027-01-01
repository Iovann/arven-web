---
name: arven-brand
description: "Applies ARVEN's official Ink Blue brand system: K4 · Noyau de Preuve seal, W3 vector wordmark, P3 · Constellation de Noyaux pattern, horizontal lockups, typography, Quiet Minimalist motion, and editorial restraint. Use when building or styling ARVEN UIs/landing pages/dashboards, generating certificates/PDFs/emails, embedding ARVEN logos/wordmarks/patterns, applying brand palette/motion, or auditing visual brand compliance."
---

# ARVEN Brand System (Ink Blue)

Canonical brand rules for **ARVEN** - *infrastructure de comprehension adaptative*. Territory: **lucidite calme** (Quiet Minimalist, rigorous, editorial precision). Active palette: **Ink Blue**.

## 1. Canonical SVGs (embed verbatim)

### Seal - `K4 · Noyau de Preuve` (sharp 45-degree corners, monochrome)

```xml
<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <polygon points="8,50 50,8 70,28 50,28 28,50"/>
  <polygon points="92,50 50,92 30,72 50,72 72,50"/>
  <polygon points="50,39 61,50 50,61 39,50"/>
</svg>
```

Meaning: upper fold (`A`) = warm observation; lower fold (`V`) = cold transfer verification; 45-degree gap = passage to lucidity; center diamond = verified proof core.

### Wordmark - `W3` (bespoke geometric stroke, detached `A` crossbar)

```xml
<svg viewBox="0 0 364 64" fill="none" stroke="currentColor" stroke-width="6.8" stroke-linejoin="miter" stroke-miterlimit="6" aria-hidden="true">
  <path d="M 8 54 L 30 14 L 52 54"/>
  <line x1="25" y1="41" x2="45" y2="41"/>
  <path d="M 88 54 L 88 13.4 L 111 13.4 C 122 13.4 127 18.5 127 25.2 C 127 31.8 122 36.8 111 36.8 L 88 36.8"/>
  <line x1="110" y1="36.8" x2="128" y2="54"/>
  <path d="M 160 10 L 182 50 L 204 10"/>
  <path d="M 274 13.4 L 240 13.4 L 240 50.6 L 274 50.6"/>
  <line x1="240" y1="32" x2="268" y2="32"/>
  <path d="M 312 54 L 312 15 L 350 49 L 350 10"/>
</svg>
```

### Pattern - `P3 · Constellation de Noyaux` (seamless `64 x 64`)

```xml
<pattern id="arven-constellation" width="64" height="64" patternUnits="userSpaceOnUse">
  <g fill="currentColor">
    <polygon points="16,11 21,16 16,21 11,16"/>
    <polygon points="48,45.5 50.5,48 48,50.5 45.5,48"/>
  </g>
</pattern>
```

Keep pattern fill opacity between **`0.08` and `0.18`** (default **`0.14`**) so surfaces stay calm behind content.

## 2. Lockup, sizing & clear-space rules

- **Name + seal:** use the **horizontal lockup** (`K4` on the left, `W3` on the right; pre-built in `../ink blue/lockup-horizontal-*.svg` / `.png`, `1600 x 480`). Keep the wordmark beside the seal - vertical stacked wordmarks are retired.
- **Square / circular / compact containers** (avatars, group icons, app tiles, badges, favicons): use **K4 alone**.
- **Clear space:** `1x` around the mark or lockup, where `x` = central proof-core width (`22` on the `100 x 100` grid; `198` on the `1280 x 1280` master grid).
- **Minimum sizes:** mark/favicon `16 px` screen (`6 mm` print); horizontal lockup `120 px` screen (`30 mm` print).
- **Integrity:** sharp 45-degree corners, fixed 180-degree rotational symmetry, strict monochrome (`currentColor`), contrast `>= 4.5:1`, no gradients, shadows, glows, or per-polygon colors.

## 3. Ink Blue palette & typography

| Role | Token | Hex |
|---|---|---|
| Primary | Bleu encre | `#082D5B` |
| Secondary 1 | Bleu gris (Mist) | `#E1E8F0` |
| Secondary 2 | Graphite | `#2B2D33` |
| Light canvas | Ivoire | `#FAFAF8` |
| Dark canvas (UI) | Charcoal | `#121418` |

| Role | Font | Weights | Usage |
|---|---|---|---|
| Display headings (`h1`, `h2`) | **Instrument Serif** | `400` (normal & italic) | Editorial hero headlines, section titles, certificates (`--font-display`) |
| Body / UI / `h3` | **Inter** | `400` / `500` / `600` | Interface copy, buttons, dashboards, documentation (`--font-sans`, `--font-heading`) |
| Data / states | **Geist Mono** | `400` / `500` | IDs, hashes, verification codes, status pills (`--font-mono`) |

## 4. Motion & Quiet Minimalist direction

- **Motion curve:** `cubic-bezier(0.2, 0.6, 0.2, 1)` (`ARVEN_EASE` in `src/lib/motion.ts`), zero overshoot or bounce.
- **Canonical K4 reveal:** calm diagonal convergence of the two folds (`(-12, 12) -> (0, 0)` and `(12, -12) -> (0, 0)` compact, `18` units in lockup), followed by a crisp two-beat **magnetic core lock (`-45deg -> 0deg`)** anchored with `transformBox: 'fill-box'` and `transformOrigin: '50% 50%'`.
- **Frontend primitives (`src/components/brand/`):**
  - `<ArvenLockupMotion />`: one-shot horizontal `K4 + W3` reveal (45-degree guide, fold convergence, `-45deg -> 0deg` core lock, glide left, letter-by-letter `W3` draw-on), then dead still.
  - `<ArvenLoader />`: block mode pairs `<ArvenLockupMotion />` with a **hairline `1px` Linear-style progress rail** (`data-loader-indicator="rail"`); inline mode uses `<ArvenSealMotion variant="loading" />` (calm breathing core opacity, zero spinning or looping lockup).
  - `<ArvenSealMotion />`: `reveal`, `loading` (compact calm core pulse), or `interactive` (subtle hover response).
- **Reduced motion:** always honor `prefers-reduced-motion` with an instant static state.
- **Quiet Minimalist restraint:** favor hairline `1px` borders, subtle tactile micro-radius (`6px` controls / `8px` cards, `0px` structural page grids), matte Ivory/Charcoal surfaces, generous whitespace, and monochrome/tonal hierarchy over heavy shadows, glassmorphism, neon effects, or flashy marketing visuals. Communicate *observed*, *interpreted*, and *recommended* states explicitly.

## 5. Official asset & component pointers

- Reusable React components: `src/components/brand/`
- Public web assets: `public/brand/`
- Visual direction & references: `docs/design-direction.md`
- Brand book & construction: `../BRANDING.md`
- Usage rules: `../ink blue/logo-usage.md`
- Typography spec: `../ink blue/typography.md`
- Strategic doctrine: `../ARVEN - Brand Book v0.md`
- Ink Blue SVGs & PNGs: `../ink blue/` and `../ink blue/png/`
- Editorial mockups: `../ink blue/mockups/`

## 6. Completion check

Before shipping any branded UI, PDF, email, or asset:

- [ ] K4 (`viewBox="0 0 100 100"`), W3 (`viewBox="0 0 364 64"`), and P3 (`64 x 64`, opacity `0.08-0.18`) match verbatim.
- [ ] Horizontal lockup used whenever the name appears with the seal; K4 alone in square/round/compact slots.
- [ ] Colors stick strictly to Ink Blue (`#082D5B`, `#E1E8F0`, `#2B2D33`, `#FAFAF8`, `#121418` dark UI canvas) with contrast `>= 4.5:1`.
- [ ] Typography roles (`Instrument Serif` for `h1`/`h2`, `Inter` for UI/body/`h3`, `Geist Mono` for data/states) respected.
- [ ] Logo animations use `cubic-bezier(0.2, 0.6, 0.2, 1)`, centered `fill-box` core pivot, zero continuous spinning, and `prefers-reduced-motion` fallback.
