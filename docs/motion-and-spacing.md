# Motion & spacing guide

The short version of how ArcCoven's UI moves and breathes. Tokens live
in `app/globals.css`; this document is the rulebook for using them.

## Spacing
- Base scale is Tailwind's (4px). Page padding: `p-6` desktop, `p-4`
  mobile. Card padding: `p-4`. Section rhythm: `space-y-6` between
  blocks, `space-y-3` inside a card, `space-y-1` for label/value pairs.
- Nothing arbitrary: if a value isn't on the scale, the design is wrong,
  not the scale. (Inline styles and one-off pixel values need a comment
  saying why.)

## Motion
- Two durations, no others: `--duration-fast: 120ms` (hover, chips,
  button state) and `--duration-base: 200ms` (panels, expansions).
- One easing: `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`.
- Animate state changes, not entrances: no page-load choreography, no
  parallax. The product is an instrument panel; motion exists to show
  that something responded.
- Live updates (WebSocket) must not animate layout — rows change content
  in place. A number that jumps is fine; a layout that jumps is a bug.
- Respect `prefers-reduced-motion`: transitions collapse to instant.
  (Global rule in globals.css — don't opt components out of it.)

## Colour
- Monochrome surfaces + status colour only (ADR 0003 in the server
  repo). Buttons are inversions of the surface/foreground pair, never a
  brand colour — a primary button must not compete with a status badge.
- Status colours are semantic and fixed: success / warning / danger /
  info, each with a `-subtle` background variant. Never invent a new
  colour for a new state; map the state onto the four.

## Accessibility standards (checked in the Step 7 pass)
- **Focus:** every interactive element shows the global `:focus-visible`
  outline (2px accent, 2px offset). Never `outline: none` without a
  replacement.
- **Tap targets:** primary actions ≥ 40px tall (`h-10`); full-width
  mobile actions 44px (`h-11`). Filter chips are the documented
  exception floor at 32px (dense desktop toolbars) and carry
  `aria-pressed`.
- **Contrast:** body text ≥ 4.5:1 in both themes. The muted foreground
  tokens (`#6e747d` light / `#8a909b` dark) are the floor — nothing
  lighter for text that carries meaning.
- **Toggles** expose state (`aria-pressed`, `aria-expanded`), icon-only
  buttons carry `aria-label`, and destructive actions use the two-tap
  ConfirmInline pattern rather than a modal.

## Components
Shared primitives live in `components/shared` and are catalogued at
`/catalog` (internal route, not in nav). Build pages from the catalog;
a new primitive lands in the catalog in the same change.
