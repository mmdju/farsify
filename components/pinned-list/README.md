# Pinned List

A list where pinning an item lifts it into its own section with a spring layout animation.

- **Category:** Showcase
- **Interaction:** Click / Keyboard
- **Dependencies:** `motion`, `lucide-react`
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

import { BookOpen, Coffee, Dumbbell, Leaf, Music2 } from "lucide-react";
import { PinnedList, type PinnedListItem } from "@/components/farsify/pinned-list";

const items: PinnedListItem[] = [
  {
    id: "cafe",
    name: "کافه لومیر",
    subtitle: "کافه · تا ۹ شب بازه",
    icon: <Coffee size={20} />,
  },
  {
    id: "books",
    name: "کتاب‌فروشی ولتا",
    subtitle: "کتاب و لوازم‌التحریر · تا ۷ عصر بازه",
    icon: <BookOpen size={20} />,
  },
  {
    id: "pilates",
    name: "استودیو پیلاتس",
    subtitle: "ورزش · کلاس ساعت ۸:۳۰ صبح",
    icon: <Dumbbell size={20} />,
  },
  {
    id: "market",
    name: "بازار ارگانیک",
    subtitle: "میوه و سبزی تازه · صبح‌های تعطیل",
    icon: <Leaf size={20} />,
  },
  {
    id: "vinyl",
    name: "وینیل و شرکا",
    subtitle: "فروشگاه موسیقی · تا ۸ شب بازه",
    icon: <Music2 size={20} />,
  },
];

export function Places() {
  return <PinnedList items={items} className="max-w-md" />;
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `items` | `PinnedListItem[]` | — | ✓ | Items to render; `id` must be unique and is used as the React key. |
| `className` | `string` | — | — | Extra class for the list wrapper, such as a max width. |

Each item takes `id`, `name`, `subtitle` and an `icon` node.

## Tips

- Items start unpinned: the pinned section appears with the first click and disappears when the last item is unpinned.
- The row keeps its DOM node when it moves, so focus stays on the pin button for keyboard users.
- Pass an icon through each item's `icon`; it renders inside the 44px icon well.
- Long names and subtitles truncate with an ellipsis, so the list never widens horizontally.
- Layout movement, section headings and the pin rotation respect `prefers-reduced-motion`.
