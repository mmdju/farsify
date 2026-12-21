# Context Meter

A context window meter card with a rolling usage figure, a stacked bar or a field of dots for five kinds of usage and the free room left, and a chip for each kind: pointing at or focusing a kind holds it while the rest fall back, and Compact folds the chat down with a ripple across the changed dots and bands.

- **Category:** Cards & Surfaces
- **Interaction:** Click / Hover / Keyboard
- **Dependencies:** `motion`
- **Live preview:** [https://farsifyui.ir/components/context-meter](https://farsifyui.ir/components/context-meter)
- **Install ID:** `context-meter`

## Install

```bash
npx shadcn@latest add @farsify/context-meter
```

Or copy `components/context-meter/context-meter.tsx` and `components/context-meter/context-meter.css` from this repository into your project.

## Usage

```tsx
"use client";

import { ContextMeter } from "@/components/farsify/context-meter";

export function ChatContextMeter() {
  return <ContextMeter />;
}

export function CustomMeter() {
  return (
    <ContextMeter
      style="Field"
      colour="Mono"
      values={{ chat: 92.4, files: 38 }}
      window={128}
      compactChat={24}
      height={320}
      radius={16}
      title="Context"
      compactLabel="Compact"
      restoreLabel="Undo"
      onChange={(state) => console.log(state)}
    />
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `style` | `"Field" \| "Bar"` | `'Bar'` | — | Which layout the meter uses: `Bar` for one stacked bar with a faint tail for free room, or `Field` for a 20 by 10 grid of dots. |
| `colour` | `"Colour" \| "Mono"` | `'Colour'` | — | Whether the five kinds use the colour palette (`Colour`) or strengths of the ink (`Mono`). |
| `values` | `Partial<Record<ContextMeterKindId, number>>` | — | — | Token usage per kind in thousands (`sys`, `tools`, `files`, `chat`, `mem`), merged over the built-in defaults; negative or non-finite entries become 0. |
| `window` | `number` | `200` | — | The context window in thousands, clamped to at least 1; it drives the room left, the `of` label and the dot and bar proportions. |
| `compactChat` | `number` | `30.4` | — | The chat's usage in thousands after Compact, clamped between 0 and the chat's current value. |
| `defaultCompact` | `boolean` | `false` | — | Whether the meter opens already compacted. Changing it after mount does not change the current state. |
| `height` | `number` | `300` | — | Minimum card height in pixels, clamped to at least 240; the `Field` layout still grows to fit its dot grid. |
| `radius` | `number` | `20` | — | Card corner radius in pixels, clamped to at least 0. |
| `title` | `string` | `'Context'` | — | Card heading. |
| `compactLabel` | `string` | `'Compact'` | — | Label of the action button before compacting. |
| `restoreLabel` | `string` | `'Undo'` | — | Label of the action button while compacted. |
| `unitLabel` | `string` | `'K'` | — | Unit printed after the figure and the window total. |
| `ofLabel` | `string` | `'of'` | — | Word placed before the window total while no kind is highlighted. |
| `kindLabels` | `Partial<Record<ContextMeterKindId, string>>` | — | — | Overrides for the five kind names shown in the chips and the figure. |
| `ariaLabel` | `string` | `'Context control'` | — | Accessible name of the meter group. |
| `onChange` | `(state: ContextMeterState) => void` | — | — | Called after Compact or the restore button is pressed, with the new `compact` flag, total `used`, `window` and per-kind `values`. |
| `className` | `string` | — | — | Extra class for the root card. |

## Tips

- Pass `values` as an object in thousands such as `{ chat: 92.4, files: 38 }` to show your own usage; omitted kinds keep the built-in defaults and negative or non-finite numbers become 0.
- Raise `window` for a larger model: the window total, the room tail and the dot field scale to it. If the values exceed the window, the room tail disappears and the dot field caps at 200 dots.
- Use `compactChat` to set how small the chat gets after Compact; it is clamped to the chat's current value, so it never makes the chat grow.
- `defaultCompact` starts the meter compacted; changing it after mount does not toggle the live state, so remount with a key or press the action button.
- The card is 309 px wide and starts 300 px tall; `height` is a minimum clamped at 240 (Field grows to fit its grid) and `radius` clamps at 0.
- Localize or reword with `title`, `compactLabel`, `restoreLabel`, `unitLabel`, `ofLabel`, `kindLabels` and `ariaLabel`; digits stay Persian and the layout stays RTL.
- Call `onChange` to mirror the meter: it fires after Compact or restore with `{ compact, used, window, values }`, where `values` reflects the compacted chat while `compact` is true.
- In `Field`, each dot is one 200th of the window (one thousand tokens at the default 200) and fills down each column from the right; in `Bar`, segment order is fixed by the uncompacted values so Compact never reshuffles them.
- Pointing at a chip, bar segment or dot (or focusing a chip) holds that kind and fades the rest; clicking a chip also holds it on touch. With `prefers-reduced-motion`, the ripple, press, scales and rolling digits become instant.

## Design notes

- **Five kinds, one reading order.** The meter tracks `sys`, `tools`, `files`, `chat` and `mem`, with built-in defaults of 4.2, 12.8, 46.1, 108.6 and 3.9 thousand tokens against a 200 thousand window. `order` is fixed from the uncompacted values, biggest first, so Compact shrinks the chat in place instead of re-sorting segments and making bands cross mid-move. With the defaults, compacting chat to 30.4 takes the total from 175.6 to 97.4 thousand.
- **A field of dots, not a chart.** The `Field` layout is a fixed 20 by 10 grid; each dot is exactly 11 by 11 px on a 3 px gap, which fills the 277 px content width of the 309 px card with 16 px side padding. Tracks are fixed pixel repeats rather than fractions because fractions put each column on its own sub-pixel and make neighbouring squares round to different sizes. Dots fill down each column from the right in RTL, and the 200 dots represent one 200th of the window each, which is one thousand tokens at the default 200 window.
- **Every dot is an index.** Dot `i` belongs to whichever kind's running total it falls inside, so a dot never moves. Compacting changes which kind each index belongs to, and the colour change is the animation. A changed dot gets a ripple delay computed along the changed indices from 1 to 221 ms (the first changed index starts at 1 because 0 means "unchanged"), spanning the 220 ms ripple so every swap has started and landed by the press wave's main knock around 280 ms.
- **Solid swap, never a blend.** A dot changing kind never interpolates between two colours. Filling, the old colour holds the base and the new colour grows over it from `scale: 0` to `1`; draining to free room, the base is the empty wash and the old colour shrinks away to reveal it. The fill animation runs 340 ms and the drain 240 ms, short enough to finish with the knock. A dot that changes kind gets a new key so its animation restarts, while unchanged dots keep theirs and stay still.
- **The rolling figure.** The readout is 30 px with proportional numerals, no letter-spacing and no odometer except when the target changes; tabular numerals made the 1 as wide as an 8, and the wheel only rolls on Compact, restore or a kind highlight. Each digit sits in a 1.15em window, keyed by its place counted from the right and by its value, so a new leading digit does not shift the keys of the digits already there and unchanged digits never move. A changed digit rises from `±0.18em` with a 2 px blur, from below when the figure grows and from above when it shrinks, using a spring with overshoot and a 70 ms per-place stagger from left to right. An `aria-live` `.ctx-sr` label carries the full value for assistive technology, and the visual odometer is hidden.
- **Compact squeezes, it does not reshuffle.** In `Bar`, each segment is a real `flex-grow` transition over 820 ms, so the rounded corners stay true every frame instead of being a layout scale. The bar is one rounded shape cut into pieces: 6 px outer corners at the two ends and 2 px where pieces meet, mapped to the start and end sides for RTL. On each press, a `data-wave` a/b flag restarts the 760 ms press keyframes, dipping to `scale: 0.965` at 38% and overshooting to `1.01` at 72%. A softer give runs down the bar with a 55 ms stagger per segment; the chat gives 0.78 while the other segments give 0.93. The grid takes the same wave uniformly, scaling both axes. The room tail and the empty dots share the faint 8% ink wash in the slab colour.
- **Pointing holds one kind.** Hovering a bar segment, dot or chip, or focusing a chip, keeps that kind at full strength while the rest fade to `opacity: 0.22`. Only opacity changes: scaling the lit dots ate into the 3 px gaps and stopped the field being an even grid. Chips also use `data-on` instead of `:hover`, so pointing at a kind in the field presses its chip too; clicking a chip sets the same highlight so touch screens have a persistent path. The chip itself gives slightly to `scale: 0.975`.
- **Colour and mono.** The five-hue palette is local to the card: blue for chat (the biggest share), violet for files, orange for tools, amber for system and green for memory, giving a clear hue jump between neighbouring bands. `Mono` maps the same kinds to strengths of the ink instead, from full ink for system through 76%, 54% and 36% down to 22% for memory, so the bands stay readable without hue. All five hues stay in local `--ctx-k-*` variables on `.ctx`.
- **Surfaces and theme tokens.** The card maps its surface to `--card`, its ink to `--foreground`, its hairline to `--border`, its focus outline to `--ring` and its font to the inherited UI font, so it follows the host theme without defining global tokens. Internal variables use a `--ctx-*` prefix on the root. In dark theme the action becomes a solid ink pill with slab-coloured text, while on a light card it stays a firm grey wash so it does not shout over the meter; the restore state is always quieter than the action, using a lower ink mix and muted words. A 1 px inset hairline uses the border token.
- **Shape and labels.** The card stays 309 px wide; `height` is a minimum (300 by default, clamped at 240) with the sections distributed by flex space-between, and the `Field` layout grows past it to fit its 136 px grid. `radius` drives the outer corners and clamps at 0. Labels default to Persian copy, and the figure uses Persian digits with the decimal separator and a separate small unit word; the odometer is isolated in `direction: ltr` so digits keep their left-to-right order inside the RTL card. The `Field` and `Bar` visuals are marked `aria-hidden`, the group carries a Persian `aria-label`, and both the action and chips are native buttons with a visible ring-token focus outline.
- **Reduced motion.** `useReducedMotion` renders the figure as static text instead of wheels. A CSS media query makes the dot, segment, chip and action transitions effectively instant, disables the press and give keyframes and the swap overlays, and hides the drain overlay so dots resolve straight to their new state. The component file stays comment-free; these notes carry the reasoning behind its constants and curves.
