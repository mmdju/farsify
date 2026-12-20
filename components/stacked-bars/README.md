# Stacked Bars

A traffic card of stacked columns: hover or scrub across a period to outline one column, dim the rest and read its total, top sources and escalated count, while the headline pops in when the period changes.

- **Category:** Lists & Data Display
- **Interaction:** Click / Hover / Drag / Keyboard
- **Dependencies:** `framer-motion`
- **Live preview:** [https://farsifyui.ir/components/stacked-bars](https://farsifyui.ir/components/stacked-bars)
- **Install ID:** `stacked-bars`

## Install

```bash
npx shadcn@latest add @farsify/stacked-bars
npm install framer-motion
```

Or copy `components/stacked-bars/stacked-bars.tsx` and `components/stacked-bars/stacked-bars.css` from this repository into your project.

## Usage

```tsx
"use client";

import {
  StackedBars,
  type StackedBarsPeriod,
  type StackedBarsSeries,
} from "@/components/farsify/stacked-bars";

const series: StackedBarsSeries[] = [
  { name: "مستقیم", color: "#3d7bff" },
  { name: "جستجو", color: "#d77bf2" },
  { name: "شبکه‌ها", color: "#ff7a1a" },
  { name: "ایمیل", color: "#ffbe1a" },
];

const periods: StackedBarsPeriod[] = [
  {
    label: "روز",
    data: [
      { label: "۱۹ مهر", short: "۱۹ مهر", values: [520, 360, 210, 260], escalated: 6 },
      { label: "۲۰ مهر", short: "۲۰ مهر", values: [480, 340, 190, 240], escalated: 4 },
    ],
  },
  {
    label: "هفته",
    data: [
      { label: "۱۳–۱۹ مهر", short: "۱۳ مهر", values: [3600, 2400, 1400, 1700], escalated: 42 },
      { label: "۲۰–۲۶ مهر", short: "۲۰ مهر", values: [3900, 2600, 1500, 1800], escalated: 51 },
    ],
  },
];

export function TrafficCard() {
  return (
    <div className="w-full max-w-[300px]">
      <StackedBars
        series={series}
        periods={periods}
        title="ترافیک"
        unit="بازدید"
        defaultPeriod="هفته"
        formatValue={(value) => value.toLocaleString("fa-IR")}
      />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `series` | `StackedBarsSeries[]` | - | - | Stack segments in stacking order; each has a name and an optional color. Without colors the built-in palette is used by index, or stepped ink in mono tone. |
| `periods` | `StackedBarsPeriod[]` | - | - | Time periods shown as tabs; each has a label and its own list of columns. Leave it out to use the built-in Persian two-period sample. |
| `bars` | `number` | `20` | - | Number of columns in the built-in sample, clamped between 2 and 30; ignored when you pass your own `periods`. |
| `gap` | `number` | `6` | - | Gap between columns in pixels; it yields before a column gets thinner than 3px. |
| `tone` | `'color' \| 'mono'` | `'color'` | - | Color mode; `mono` turns the series into stepped shades of the theme ink and draws escalated bars as a hatched ink fill. |
| `title` | `string` | `'Traffic'` | - | Heading at the start of the card; also the fallback accessible name. |
| `unit` | `string` | `'visits'` | - | Unit placed beside the headline figure and read in its screen-reader label; an empty string hides it. |
| `escalatedLabel` | `string` | `'Escalated'` | - | Tooltip row label for the bars under the baseline. |
| `formatValue` | `(value: number) => string` | - | - | Formats every number shown in the headline, tooltip and screen-reader text; the default rounds and formats with Persian digits. Non-numeric text is animated as one label. |
| `defaultPeriod` | `string` | `'Week'` | - | Label of the period shown first; changing it also switches the active tab. An unknown label falls back to the first period. |
| `value` | `number \| null` | - | - | Controlled selected column index, or null for no selection; leave it out to keep the state internal. |
| `defaultValue` | `number \| null` | `null` | - | Selected column index in uncontrolled mode, or null for none. |
| `onChange` | `(index: number \| null) => void` | - | - | Runs with the new selected column index, or null when the selection is cleared. |
| `ariaLabel` | `string` | - | - | Accessible name of the card group; defaults to `title`. |
| `className` | `string` | - | - | Extra class on the component root. |
| `style` | `CSSProperties` | - | - | Inline styles merged on the component root, for custom width or placement; layout variables are still set by the component. |

## Tips

- Without `periods`, the built-in two-period sample is shown; `bars` only trims that sample and is ignored once you pass your own periods.
- `values` is matched to `series` by index: missing entries are treated as zero and extra ones are ignored; a series without `color` falls back to the built-in palette, or stepped ink in mono tone.
- The escalated band and its tooltip row stay hidden until at least one column has `escalated` greater than zero.
- `formatValue` receives the raw number and its output is used everywhere; if it returns Persian text, the headline animates as one label so the letters keep their joining.
- The period tabs are built from `periods`; keep their labels short and unique, and pass two or more periods when you want the switch to appear.
- All colors and type come from the project's semantic tokens (`--foreground`, `--card`, `--border`, `--ring`, `--destructive`, `--font-sans`) scoped to the component; no global tokens are added.
- The card is 300px wide and shrinks with its container; override the width with `style` when you need another size.
- On touch, drag across the plot to scrub and release to clear; with a mouse the selection follows the pointer and clears when it leaves the plot.
- Under `prefers-reduced-motion` the intro, tab thumb, ring and tooltip springs and digit pop resolve instantly.
