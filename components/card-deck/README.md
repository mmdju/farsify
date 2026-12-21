# Card Deck

A stack of photo cards in depth, each stepped further back and up to the right and slanted, where pressing or flinging the front card sends it to the back while the others step forward; auto mode reshuffles on a timer.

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
      <CardSwap cards={photos} auto every={4} />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `cards` | `CardSwapCard[]` | - | - | The photo cards in the deck; each has a `title`, an image `src`, an optional `id` and an optional `alt`. Without them, four Persian sample cards appear. |
| `width` | `number` | `360` | - | Width of the scene box in pixels; the stack scales down to fit narrower containers. |
| `height` | `number` | `350` | - | Height of the scene box in pixels; together with `width` it sets the aspect ratio. |
| `cardWidth` | `number` | `196` | - | Width of each card in pixels. |
| `cardHeight` | `number` | `246` | - | Height of each card in pixels. |
| `stepX` | `number` | `34` | - | Horizontal offset of each step back in pixels; back cards sit that much further to the right. |
| `stepY` | `number` | `26` | - | Vertical lift of each step back in pixels; back cards sit that much higher. |
| `stepZ` | `number` | `70` | - | Depth of each step back in pixels; combined with `perspective` the back cards look smaller. |
| `skew` | `number` | `6` | - | Slant of the cards in degrees, applied with `skewY`; a negative value leans them the other way. |
| `cardRadius` | `number` | `20` | - | Corner radius of the card frame in pixels; the photo corner stays 3px smaller to keep the corners concentric. |
| `perspective` | `number` | `1000` | - | Perspective depth of the stage in pixels; smaller values exaggerate the depth of the stack. |
| `duration` | `number` | `600` | - | Transform transition time in milliseconds when a card moves between slots; zero moves instantly. |
| `auto` | `boolean` | `false` | - | Swaps the front card automatically every `every` seconds, pausing while hovered, focused, dragged or hidden; off by default so the stack stays still while the page is read. |
| `every` | `number` | `4` | - | Seconds between automatic swaps when `auto` is on; clamped to at least 1.5 seconds. |
| `draggable` | `boolean` | `true` | - | Whether the front card can be dragged and flung to swap it; with `false` it still swaps on click and keyboard. |
| `pauseOnHover` | `boolean` | `true` | - | Pauses automatic swaps while a pointer is over the deck; keyboard focus always pauses them. |
| `onChange` | `(card: CardSwapCard, index: number) => void` | - | - | Runs after every swap with the new front card and its index in `cards`. |
| `ariaLabel` | `string` | `'Card stack'` | - | Accessible name of the deck group. |
| `className` | `string` | - | - | Extra class on the component root. |
| `style` | `CSSProperties` | - | - | Inline styles merged on the component root, for custom width or placement; layout variables are still set by the component. |

## Tips

- A card is its slot: the order is the only state and every slot is a fixed transform, so a swap simply moves each card to a new slot and lets the transition carry it. The card sent to the back takes the back slot's paint order at once and travels there behind the others.
- The stage is flat (no `preserve-3d`) so paint order comes from `z-index` and not from depth; the perspective sits on the stage and is aimed at the middle of the scene box so the stack pivots around the same point it would sit on.
- Drag only moves the grabbed card and the window hears the gesture, so the drag cannot be lost at the edge of the box or picked up by a card the pointer passes over. A real press takes over from a scripted one.
- Past a little way the dragged card sits on a rubber band (`160 * tanh(distance / 160)`), so a long drag cannot carry it out of the box. A press, or a drag far or quick enough, sends the card to the back; anything shorter springs it back into the front slot.
- Every card returns to its slot on a swap, so no drag survives a swap and a card is never left where a hand once put it.
- Auto is off by default because a stack that reshuffles on a timer keeps moving while the page is being read; when it is on it pauses on hover, on keyboard focus, during a drag and while the tab is hidden.
- A card is a photo in a 3px slab frame, its corner concentric with the photo's (`cardRadius` minus 3px), with a solid label pill in the corner. There are no shadows: depth comes from the stack and a 1px hairline edge.
- The geometry is not mirrored in RTL: the stack opens up and to the right with a 6-degree slant, the stage sits 30px from the left and 24px from the bottom, and the label sits bottom-left, while the card titles and labels stay Persian and right-to-left.
- The scene scales down to fit its container and never scales above 1:1, so the same 360x350 layout works in narrow columns and on 390px screens.
- The CSS needs no new global tokens: the slab and ink map to `--card` and `--foreground` on the component root, type uses `--font-sans`, the hairline uses `--border`, the focus ring uses `--ring`, and each card receives its slot transform through the local `--csw-t` variable.
- The front card is a keyboard button: Enter or Space sends it to the back, focus follows the new front card, back cards are hidden from assistive technology, and `prefers-reduced-motion` removes the transition.
