# Card Deck

A deck of photo cards stacked in depth: pull or click the front card and it goes to the back while the rest move forward with a smooth motion.

- **Category:** Carousels & Decks
- **Interaction:** Drag / Click / Keyboard
- **Dependencies:** none
- **Live preview:** [https://farsifyui.ir/components/card-deck](https://farsifyui.ir/components/card-deck)
- **Install ID:** `card-deck`

## Install

```bash
npx shadcn@latest add @farsify/card-deck
```

Or copy `components/card-deck/card-deck.tsx` and `components/card-deck/card-deck.css` from this repository into your project.

## Usage

```tsx
"use client";

import { CardSwap, type CardSwapCard } from "@/components/farsify/card-deck";

const photos: CardSwapCard[] = [
  { id: "mount", title: "کوهستان", src: "/photos/mountain.jpg" },
  { id: "bloom", title: "شکوفه", src: "/photos/flower.jpg" },
  { id: "peak", title: "قله", src: "/photos/peak.jpg" },
  { id: "wings", title: "پروانه", src: "/photos/butterfly.jpg" },
];

export function PhotoDeck() {
  return (
    <div className="w-full max-w-[360px]">
      <CardSwap cards={photos} auto every={2.5} />
    </div>
  );
}

// ---------- نمونه‌های بیشتر ----------
<CardSwap skew={-8} cardRadius={12} stepX={42} stepY={30} />
<CardSwap cards={photos} draggable={false} every={6} />
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `cards` | `CardSwapCard[]` | `[{"id":"mount","title":"Mountain","src":"/photos/mountain.jpg"},{"id":"bloom","title":"Blossom","src":"/photos/flower.jpg"},{"id":"peak","title":"Peak","src":"/photos/peak.jpg"},{"id":"wings","title":"Butterfly","src":"/photos/butterfly.jpg"}]` | — | The deck cards; each has a `title`, a `src` and an optional `id` and `alt`. |
| `width` | `number` | `360` | — | Width of the scene frame in pixels; it scales down on narrower widths. |
| `height` | `number` | `350` | — | Height of the scene frame in pixels; together with `width` it sets the aspect ratio. |
| `cardWidth` | `number` | `196` | — | Width of each card in pixels. |
| `cardHeight` | `number` | `246` | — | Height of each card in pixels. |
| `stepX` | `number` | `34` | — | Horizontal offset of each card further back in pixels; cards further back sit further to the right. |
| `stepY` | `number` | `26` | — | Vertical rise of each card further back in pixels. |
| `stepZ` | `number` | `70` | — | Depth of each card further back in pixels; with `perspective` the back cards look smaller. |
| `skew` | `number` | `6` | — | Slant of the cards in degrees; a negative number leans them the other way. |
| `cardRadius` | `number` | `20` | — | Corner radius of the card frame in pixels; the photo corner is 3px smaller so the corners stay concentric. |
| `perspective` | `number` | `1000` | — | Perspective depth of the scene in pixels; less means more depth. |
| `duration` | `number` | `600` | — | Duration of the card swap in milliseconds; zero means instant. |
| `auto` | `boolean` | `false` | — | Swap the front card automatically every `every` seconds; pauses on hover, focus, drag and a hidden tab. |
| `every` | `number` | `2.5` | — | Interval between automatic swaps in seconds; at least 1.5 seconds. |
| `draggable` | `boolean` | `true` | — | Let the front card also swap by dragging; when off, click and keyboard still work. |
| `pauseOnHover` | `boolean` | `true` | — | Pause automatic swaps while the pointer is over the deck. |
| `onChange` | `(card: CardSwapCard, index: number) => void` | — | — | Runs after every swap with the front card and its index. |
| `ariaLabel` | `string` | `'Card stack'` | — | Accessible label of the whole deck. |
| `className` | `string` | — | — | Extra class on the root. |
| `style` | `CSSProperties` | — | — | Inline style on the root; layout variables are set by the component itself. |

## Tips

- If your images have different ratios, match `cardWidth` and `cardHeight` to them so they are not cropped.
- For a stronger sense of depth, lower `perspective`; too low makes the cards look exaggerated.
- With `auto` the deck moves on its own; turn it off if you want the user to control it.
- `draggable` only enables dragging the front card; with `draggable={false}` click and keyboard still work.
- The front card is reachable with Tab and swaps with Enter/Space; the cards behind are hidden from screen readers.

## Demo images

This component is shown with images on the website; those images are intentionally not part of this repository. Default paths used in the code and in the example above:

- `/photos/mountain.jpg`
- `/photos/flower.jpg`
- `/photos/peak.jpg`
- `/photos/butterfly.jpg`

Point them at your own files, or pass your images through props.

