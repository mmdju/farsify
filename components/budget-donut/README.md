# Budget Donut

A monthly budget drawn as a ring of soft slices that you can pick, lift and tip between a raised 3D view and a flat view.

- **Category:** Lists & Data Display
- **Interaction:** Click / Hover / Keyboard
- **Dependencies:** `framer-motion`
- **Live preview:** [https://farsifyui.ir/components/budget-donut](https://farsifyui.ir/components/budget-donut)
- **Install ID:** `budget-donut`

## Install

```bash
npx shadcn@latest add @farsify/budget-donut
npm install framer-motion
```

Or copy `components/budget-donut/budget-donut.tsx` and `components/budget-donut/budget-donut.css` from this repository into your project.

## Usage

```tsx
"use client";

import {
  BudgetDonut,
  type BudgetDonutItem,
} from "@/components/farsify/budget-donut";

const items: BudgetDonutItem[] = [
  { name: "مسکن", amount: 144, color: "#3d7bff" },
  { name: "غذا", amount: 61, color: "#c86ff0" },
  { name: "حمل‌ونقل", amount: 29, color: "#ffb224" },
  { name: "تفریح", amount: 32, color: "#34c759" },
  { name: "پس‌انداز", amount: 93, color: "#38bdf8" },
];

export function MonthlyBudget() {
  return (
    <div className="w-full max-w-[360px]">
      <BudgetDonut
        items={items}
        title="بودجه"
        unit="هزار تومان"
        onChange={(index) => console.log(index)}
      />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `items` | `BudgetDonutItem[]` | - | yes | Categories in ring order; each needs a name and a positive amount, plus an optional slice color. Without a color the built-in five-color palette is used by index. |
| `title` | `string` | `'Budget'` | - | Heading at the start of the card; also the fallback accessible name. |
| `unit` | `string` | `'thousand toman'` | - | Unit placed under the central figure and read in its screen-reader label; an empty string hides it. |
| `tone` | `'color' \| 'mono'` | `'color'` | - | Color mode; `mono` turns the slices into stepped shades of the theme ink instead of their own colors. |
| `depth` | `number` | `24` | - | Height of the walls under the slices in the 3D view, in pixels; zero removes them. |
| `hole` | `number` | `68` | - | Size of the center hole as a percentage of the outer radius. |
| `defaultView` | `'3d' \| 'flat'` | `'3d'` | - | View the ring starts in; changing it also switches the current view. |
| `value` | `number \| null` | - | - | Controlled selected category index, or null for no selection; leave it out to keep the state internal. |
| `defaultValue` | `number \| null` | `null` | - | Selected category index in uncontrolled mode, or null for none. |
| `onChange` | `(index: number \| null) => void` | - | - | Runs with the new selected index, or null when the selection is cleared. |
| `ariaLabel` | `string` | - | - | Accessible name of the card group; defaults to `title`. |
| `className` | `string` | - | - | Extra class on the component root. |

## Tips

- Amounts and percentages are shown in Persian digits; pass `unit=""` when the numbers are plain counts.
- Use `value` and `onChange` to mirror the selected category in your own state; leave both out and the component keeps the selection itself.
- `depth` affects only the 3D view, and `hole` stays inside 30 to 90 percent, so extreme values cannot break the ring.
- With `tone="mono"` the slices are shades of the theme ink and stay readable in both light and dark themes without category colors.
- The card is 360px wide and shrinks to its container below that, so it needs no horizontal scrolling on a 390px screen.
- Under `prefers-reduced-motion` the intro, selection lift, view change and rolling digits all resolve instantly.
