# Budget Donut

A monthly budget donut with soft slices you can select and lift, and switch between a 3D and a flat view.

- **Category:** Lists & Data Display
- **Interaction:** Click / Hover / Keyboard
- **Dependencies:** `motion`
- **Live preview:** [https://farsifyui.ir/components/budget-donut](https://farsifyui.ir/components/budget-donut)
- **Install ID:** `budget-donut`

## Install

```bash
npx shadcn@latest add @farsify/budget-donut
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

// ---------- نمونه‌های بیشتر ----------
<BudgetDonut items={items} defaultView="flat" tone="mono" depth={16} />
<BudgetDonut items={items} hole={60} defaultValue={0} />
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `items` | `BudgetDonutItem[]` | — | yes | The categories in ring order; each has a `name`, a positive `amount` and an optional color. |
| `title` | `string` | `'Budget'` | — | Heading at the top of the card and the default accessible label. |
| `unit` | `string` | `'thousand toman'` | — | Unit under the middle figure and in the screen-reader label; leave empty to hide it. |
| `tone` | `"color" \| "mono"` (`color` · `mono`) | `'color'` | — | Color of the categories or a single-tone ink ramp. |
| `depth` | `number` | `24` | — | Height of the slice walls in the 3D view, in pixels; zero means no walls. |
| `hole` | `number` | `68` | — | Size of the center hole relative to the outer radius, percent; between 30 and 90. |
| `defaultView` | `"3d" \| "flat"` (`3d` · `flat`) | `'3d'` | — | Initial view of the ring; changing it also changes the current view. |
| `value` | `number \| null` | — | — | Index of the selected category in controlled mode; `null` means no selection. |
| `defaultValue` | `number \| null` | `null` | — | The initially selected category in uncontrolled mode. |
| `onChange` | `(index: number \| null) => void` | — | — | Runs with the new index or `null` when the selection is cleared. |
| `ariaLabel` | `string` | — | — | Accessible label of the group; defaults to `title`. |
| `className` | `string` | — | — | Extra class on the root. |
| `autoPreview` | `boolean` | `false` | — | Demo mode - cycles through categories and views on its own. Leave it off in normal use. |

## Tips

- To give a category its own color, pass `color` in the item; without it the built-in five-color palette is used in order.
- If you show the budget total with Persian digits, set `unit` precisely.
- `depth` and `hole` change the ring's look; less `depth` works better for small cards.
- To keep the selection in sync with your app, pass `value` and `onChange`; `defaultValue` only sets the starting point.
- With `tone="mono"` and `defaultView="flat"`, the chart suits simple and print reports.

