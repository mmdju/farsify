# Pinned List

A list where pinning an item lifts it into its own section with a spring layout animation.

- **Category:** Inputs
- **Interaction:** Click / Keyboard
- **Dependencies:** `clsx`, `lucide-react`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/pinned-list](https://farsifyui.ir/components/pinned-list)
- **Install ID:** `pinned-list`

## Install

```bash
npx shadcn@latest add @farsify/pinned-list
```

Or copy `components/pinned-list/pinned-list.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { Folder, Mail } from "lucide-react";
import {
  PinnedList,
  type PinnedListItem,
} from "@/components/farsify/pinned-list";

const items: PinnedListItem[] = [
  {
    id: "projects",
    name: "پروژه‌ها",
    subtitle: "۴ پوشه",
    icon: <Folder size={18} />,
  },
  {
    id: "inbox",
    name: "صندوق ورودی",
    subtitle: "۱۲ پیام",
    icon: <Mail size={18} />,
  },
];

export function Shortcuts() {
  return (
    <PinnedList
      items={items}
      defaultPinnedIds={["projects"]}
      pinnedLabel="سنجاق‌شده‌ها"
      onChange={(ids) => console.log(ids)}
    />
  );
}

// ---------- نمونه‌های بیشتر ----------
export function CompactPins() {
  return (
    <PinnedList
      items={items}
      size="sm"
      gap={3}
      corner={22}
      pinColor="#3b82f6"
      showHeadings={false}
    />
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `items` | `PinnedListItem[]` | `—` | — | Items to render; `id` must be unique and is used as the React key. |
| `className` | `string` | `—` | — | Extra class for the list wrapper, such as a max width. |
| `defaultPinnedIds` | `string[]` | `[]` | — | Ids that start in the pinned section. |
| `pinnedLabel` | `string` | `"سنجاق‌شده‌ها"` | — | Heading above the pinned rows. |
| `allLabel` | `string` | `"همهٔ موارد"` | — | Heading above the rest of the rows. |
| `showHeadings` | `boolean` | `true` | — | Show both section headings. |
| `corner` | `number` | `16` | — | Row corner radius, in pixels. |
| `gap` | `number` | `6` | — | Space between rows, in pixels. |
| `iconSize` | `number` | `44` | — | Width and height of the icon well, in pixels. |
| `size` | `"sm" \| "md" \| "lg"` (`sm` · `md` · `lg`) | `"md"` | — | Row padding and text size. |
| `pinColor` | `string` | `"var(--foreground)"` | — | Fill of the pin button while an item is pinned. |
| `surfaceColor` | `string` | `theme` | — | Row surface; follows the theme when omitted. |
| `textColor` | `string` | `theme` | — | Row title color; follows the theme when omitted. |
| `onChange` | `(pinnedIds: string[]) => void` | `—` | — | Reports the pinned ids after every change. |
| `autoPreview` | `boolean` | `false` | — | Site preview only: pins two items, then unpins them. |

## Tips

- Items start unpinned: the pinned section appears with the first click and disappears when the last item is unpinned.
- The row keeps its DOM node when it moves, so focus stays on the pin button for keyboard users.
- Pass an icon through each item's `icon`; it renders inside the icon well.
- Long names and subtitles truncate with an ellipsis, so the list never widens horizontally.
- Layout movement, section headings and the pin rotation respect `prefers-reduced-motion`.
- Start with rows already pinned through `defaultPinnedIds`; `onChange` hands you the id array after every change.
- `pinColor` fills only the pin button and the icon ink follows the theme, so all four dock colors stay readable in both themes.
- `size`, `corner`, `gap` and `iconSize` build the row look; for a compact list use `sm` with a small gap.
- With `showHeadings={false}` the headings disappear and the list reads without sections.

