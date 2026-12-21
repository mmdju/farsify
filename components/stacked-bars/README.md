# Stacked Bars

A stacked column chart card for traffic: hover or drag over a period or column to outline it, dim the rest, and read its total, top sources and escalated count.

- **Category:** Lists & Data Display
- **Interaction:** Click / Hover / Drag / Keyboard
- **Dependencies:** `motion`
- **Live preview:** [https://farsifyui.ir/components/stacked-bars](https://farsifyui.ir/components/stacked-bars)
- **Install ID:** `stacked-bars`

## Install

```bash
npx shadcn@latest add @farsify/stacked-bars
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
      { label: "شنبه", short: "شنبه", values: [520, 360, 210, 260], escalated: 6 },
      { label: "یک‌شنبه", short: "یک‌شنبه", values: [480, 340, 190, 240], escalated: 4 },
    ],
  },
  {
    label: "هفته",
    data: [
      { label: "هفته اول", short: "۱", values: [3600, 2400, 1400, 1700], escalated: 42 },
      { label: "هفته دوم", short: "۲", values: [3900, 2600, 1500, 1800], escalated: 51 },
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
        onChange={(index) => console.log(index)}
      />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `series` | `StackedBarsSeries[]` | `[{"name":"Direct"},{"name":"Search"},{"name":"Social"},{"name":"Email"}]` | — | The series with a name and optional color; a series without a color picks one from the built-in palette. |
| `periods` | `StackedBarsPeriod[]` | `[]` | — | The periods; each has a `label` and `data`: an array of columns with `label`, `short`, `values` and optional `escalated`. |
| `bars` | `number` | `20` | — | Number of columns when `periods` is not given; between 2 and 30. |
| `gap` | `number` | `6` | — | Gap between columns in pixels; it narrows by itself on narrow widths. |
| `tone` | `"color" \| "mono"` (`color` · `mono`) | `'color'` | — | Color of the series or a single-tone ink ramp. |
| `title` | `string` | `'Traffic'` | — | Card heading. |
| `unit` | `string` | `'visits'` | — | Unit beside the figure and in the tooltip; an empty string hides it. |
| `escalatedLabel` | `string` | `'Escalated'` | — | Label of the escalated row in the tooltip. |
| `formatValue` | `(value: number) => string` | — | — | Format the numbers; the default uses Persian digits with separators. |
| `defaultPeriod` | `string` | `'Week'` | — | The period selected first; if not found, the first period is used. |
| `value` | `number \| null` | — | — | Index of the selected column in controlled mode; `null` means no selection. |
| `defaultValue` | `number \| null` | `null` | — | The initially selected column in uncontrolled mode. |
| `onChange` | `(index: number \| null) => void` | — | — | Runs with the index when a column is selected or cleared. |
| `ariaLabel` | `string` | — | — | Accessible label of the group; falls back to `title`. |
| `className` | `string` | — | — | Extra class on the root. |
| `style` | `CSSProperties` | — | — | Inline style on the root. |
| `autoPreview` | `boolean` | `false` | — | Demo mode - cycles through periods and columns on its own. Leave it off in normal use. |

## Tips

- If you have real data, pass `periods`; otherwise `bars` sets the number of sample columns.
- Give each series its `color`; without it the built-in six-color palette is used.
- To keep the exact value of a column, pass `value` and `onChange` controlled so it stays in sync with your app.
- With `tone="mono"` the chart suits single-color and print reports.
- The left and right arrow keys work correctly in RTL too; Home and End jump to the first and last column.

