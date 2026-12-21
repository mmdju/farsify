# Context Control

A usage control card for the context window with a counting figure and a bar or dot field; compacting the chat frees part of the space and shows a wave of change.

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

export function ContextPanel() {
  return <ContextMeter />;
}

// ---------- نمونه‌های بیشتر ----------
<ContextMeter
  style="Field"
  colour="Mono"
  values={{ chat: 92.4, files: 38 }}
  window={128}
  compactChat={24}
  height={320}
  radius={16}
  title="کنترل کانتکست"
  compactLabel="فشرده کن"
  restoreLabel="برگردان"
  onChange={(state) => console.log(state)}
/>
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `style` | `"Field" \| "Bar"` (`Bar` · `Field`) | `'Bar'` | — | Meter layout: `Bar` for a stacked bar and `Field` for a 20 by 10 dot grid. |
| `colour` | `"Colour" \| "Mono"` (`Colour` · `Mono`) | `'Colour'` | — | Color palette of the five usage kinds, or the single-tone ink ramp. |
| `values` | `Partial<Record<ContextMeterKindId, number>>` | `'Sample values'` | — | Usage of each kind (`sys`, `tools`, `files`, `chat`, `mem`) in thousands; merged over the defaults. |
| `window` | `number` | `200` | — | Size of the context window in thousands; at least 1. |
| `compactChat` | `number` | `30.4` | — | Chat usage after compacting, in thousands; clamped between zero and the current chat value. |
| `defaultCompact` | `boolean` | `false` | — | Start in the compacted state; changing it after mount has no effect on the current state. |
| `height` | `number` | `300` | — | Minimum height of the card in pixels; at least 240. |
| `radius` | `number` | `20` | — | Corner radius of the card in pixels. |
| `title` | `string` | `'Context Control'` | — | Heading at the top of the card. |
| `compactLabel` | `string` | `'Compact'` | — | Button text before compacting. |
| `restoreLabel` | `string` | `'Restore'` | — | Button text in the compacted state. |
| `unitLabel` | `string` | `'K'` | — | Unit after the figure and beside the window. |
| `ofLabel` | `string` | `'of'` | — | Word before the window total when no kind is highlighted. |
| `kindLabels` | `Partial<Record<ContextMeterKindId, string>>` | — | — | Custom names for the five usage kinds in the chips and the figure. |
| `ariaLabel` | `string` | `'Context Control'` | — | Accessible label of the whole group. |
| `onChange` | `(state: ContextMeterState) => void` | — | — | Runs after compacting or restoring with the new state. |
| `autoPreview` | `boolean` | `false` | — | Demo mode - compacts and restores by itself. Leave it off in normal use. |
| `className` | `string` | — | — | Extra class on the card. |

## Tips

- For smaller windows pass a smaller `window` so the numbers and ratios stay realistic.
- If you only want a different shape, `style="Field"` gives finer dots and more room.
- Negative or invalid values count as zero; `compactChat` is clamped to the current chat value.
- Use `onChange` to store the compact state in your app; `defaultCompact` only sets the starting state.
- Colors come from the component's own palette and match light and dark themes; in `Mono` mode everything becomes an ink ramp.

