---
version: alpha
name: CSC 4330 Study Minimal
description: High-signal academic study workspace with architectural paper minimalism, 1px hairline structure, cobalt indigo accents, and light/dark system adaptation.
colors:
  primary: "#2451D1"
  primary-dark: "#7AA2FF"
  primary-hover: "#1D42AF"
  surface: "#FAFBFD"
  surface-card: "#FFFFFF"
  surface-subtle: "#F1F5F9"
  on-surface: "#0F172A"
  on-surface-muted: "#475569"
  border: "#E2E8F0"
  success: "#0F766E"
  error: "#BE123C"
  on-primary: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.015em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.45
  code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 48px
  nav-tab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 48px
  nav-tab-active:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
  nav-tab-active-dark:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.md}"
  card-surface:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 24px
  hairline-divider:
    backgroundColor: "{colors.border}"
    height: 1px
  status-success:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.success}"
    rounded: "{rounded.sm}"
    padding: 8px
  status-error:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.error}"
    rounded: "{rounded.sm}"
    padding: 8px
  input-field:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 48px
  flashcard-stage:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 32px
---

## Overview

CSC 4330 Study Minimal is a focused final exam workspace built for rapid scanning, paper-ready diagram recall, flashcard drilling, and printable practice testing. Every visual choice removes decorative noise so concepts, code diffs, and UML relationships occupy the primary visual field.

## Colors

The palette pairs architectural off-white paper (`#FAFBFD`) and pure white reading surfaces (`#FFFFFF`) with hue-shifted Cobalt Indigo (`#2451D1`) for interactive focus and active state energy. In dark mode, surfaces invert to deep ink (`#0D1117`) and slate ink (`#151B23`) while Cobalt Indigo shifts luminance and hue toward Luminous Periwinkle (`#7AA2FF`) rather than linear chalky tinting. All primary and secondary text tokens maintain at least 4.5:1 WCAG AA contrast across light and dark modes.

## Typography

Two typefaces carry the entire hierarchy: `Inter` for headings, prose, and `tabular-nums` telemetry (timers, scores, counts), and `JetBrains Mono` for code snippets, Git commands, and UML signatures. Body typography uses strictly three steps below `h1` (`20px`, `15px`, `13px`), relying on weight and muted slate tone rather than intermediate sizes.

## Layout & Spacing

Spacing follows an 8px rhythm (`4px`, `8px`, `16px`, `24px`, `32px`, `48px`). The desktop Guide view places a sticky 240px chapter outline beside a `65ch` to `76ch` primary reading column (`max-inline-size: 1180px` container). Below `960px`, the outline collapses cleanly into an inline chapter selector with zero horizontal overflow at `390x844`.

## Elevation & Depth

Hierarchy relies on tonal surface separation (`surface` vs `surface-card` vs `surface-subtle`) and crisp `1px` hairline borders (`#E2E8F0` light, `#263040` dark) instead of drop shadows. No nested card-in-card borders are used.

## Shapes

Interactive buttons, navigation tabs, and content surfaces use `6px` (`rounded.md`). Inputs and inline code blocks use `4px` (`rounded.sm`), and the central flashcard stage uses `10px` (`rounded.lg`).

## Motion & Micro-interaction

| Token | Duration | Delay | Timing Function | Usage |
| --- | --- | --- | --- | --- |
| `state-change` | `160ms` | `0ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Tab highlight, button hover, focus ring, toggle state |
| `surface-enter` | `220ms` | `0ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | View transition reveal, accordion disclosure open |
| `surface-exit` | `140ms` | `0ms` | `cubic-bezier(0.4, 0, 1, 1)` | View transition exit, accordion disclosure collapse |
| `card-flip` | `240ms` | `0ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Flashcard front-to-back answer reveal |

View switches use `document.startViewTransition()` with explicit programmatic focus routing. Native `<details>` disclosure blocks animate `block-size` via `interpolate-size: allow-keywords` and `transition-behavior: allow-discrete`. A 2px scroll-progress indicator tracks reading depth via `animation-timeline: scroll()`. All spatial motion honors `@media (prefers-reduced-motion: reduce)`.

## Voice & Content Strategy

Copy is telegraphic, direct, and technical: bold lead-ins, Bad vs Fix code comparisons, and recognition-cue tables. No filler phrases, no eyebrow kickers, no decorative badges, and no em-dashes in UI text.

## Components

Interactive targets (`button`, `a`, `summary`, `input`, `select`, and answer options) enforce a minimum `48px` block size (`min-block-size: 48px`) and at least `48px` inline width for compact controls. Focus indicators use a `3px` high-contrast outline with `3px` offset on `:focus-visible`.

## Do's and Don'ts

- Do open directly into live Guide content with a compact single-line header.
- Do validate all light and dark token pairs for WCAG AA 4.5:1 contrast.
- Don't place headings inside `<summary>` elements or trap keyboard focus.
- Don't add decorative chips, eyebrow kickers, or nested card borders.
- Don't use `transition: all`; name explicit compositor-friendly properties.
