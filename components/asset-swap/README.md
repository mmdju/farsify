# Asset Swap

Two stacked slabs show an asset, its amount and its USD value: press the arrow between them to reverse which side pays, or press an asset to grow that slab into a picker in place and choose another.

- **Category:** Cards & Surfaces
- **Interaction:** Click / Keyboard
- **Dependencies:** `lucide-react`, `motion`
- **Live preview:** [https://farsifyui.ir/components/asset-swap](https://farsifyui.ir/components/asset-swap)
- **Install ID:** `asset-swap`

## Install

```bash
npx shadcn@latest add @farsify/asset-swap
```

Or copy `components/asset-swap/asset-swap.tsx` and `components/asset-swap/asset-swap.css` from this repository into your project.

## Usage

```tsx
"use client";

import { AssetSwap } from "@/components/farsify/asset-swap";

export function ExchangeWidget() {
  return <AssetSwap />;
}

// ---------- نمونه‌های بیشتر ----------
export function CurrencySwap() {
  return (
    <AssetSwap
      assets="currency"
      defaultPair={["USD", "JPY"]}
      feePercent={0.5}
      width={340}
      corner={24}
      bounce={45}
      onChange={(selection) => console.log(selection)}
    />
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `assets` | `"crypto" \| "currency"` | `'crypto'` | — | Which asset set the slabs pick from: `crypto` for the five coins or `currency` for the five currencies; changing it resets the pair to the active set's starting pair (or `defaultPair` when valid) and closes an open picker. |
| `defaultPair` | `[string, string]` | — | — | Preferred starting symbols as `[pay, receive]`; falls back to the set's own starting pair when a symbol is missing from the active set or both symbols match. Changing it resets the pair. |
| `defaultReversed` | `boolean` | `false` | — | Whether the swap opens with the arrow already flipped so the bottom slab pays. Changing it after mount does not change the current state. |
| `feePercent` | `number` | `0.3` | — | Fee taken from the receiving side as a percentage, clamped between 0 and 100; `0.3` means 0.3%. |
| `bounce` | `number` | `30` | — | How much the arrow overshoots as it turns, 0 to 100; values outside that range are clamped. |
| `corner` | `number` | `20` | — | The slabs' corner radius in pixels, clamped to at least 0; the arrow button follows it up to a circle at 20. |
| `width` | `number` | `300` | — | Preferred card width in pixels, clamped to at least 240; the card still shrinks to fit a narrower container. |
| `payLabel` | `string` | `'You pay'` | — | Role label of the paying slab and the picker heading opened from it. |
| `receiveLabel` | `string` | `'You receive'` | — | Role label of the receiving slab and the picker heading opened from it. |
| `ariaLabel` | `string` | `'Asset swap'` | — | Accessible name of the swap group. |
| `onChange` | `(selection: AssetSwapSelection) => void` | — | — | Called after the arrow reverses or an asset is chosen, with the new symbols, both computed amounts and whether the bottom slab is paying (`reversed`). |
| `className` | `string` | — | — | Extra class for the root card. |

## Tips

- Pass `defaultPair` as `[paySymbol, receiveSymbol]` such as `["ETH", "BTC"]` to choose the opening pair; missing or duplicate symbols fall back to the active set's starting pair.
- Use `feePercent` to match your exchange fee; it is a percentage from 0 to 100, so the default `0.3` takes 0.3% from the receiving side.
- `defaultReversed` opens with the bottom slab paying; changing it after mount does not flip the live swap, so remount with a key or press the arrow to change direction at runtime.
- Call `onChange` to mirror the swap in a parent: it fires after the arrow reverses or an asset is chosen with `paySymbol`, `receiveSymbol`, `payAmount`, `receiveAmount` and `reversed`.
- Choosing the asset already sitting on the other slab swaps the two sides instead of allowing the same asset in both.
- The card starts at 300×235 px; `width` clamps at 240 and still shrinks to fit narrow containers, while `corner` shapes the slabs and the arrow follows it up to a circle at 20.
- With `prefers-reduced-motion`, the slab growth, arrow turn and fades become instant; opening a picker moves focus to its first row and Escape, the close button or choosing an asset returns focus to the coin button.

## Design notes

- The arrow counts half-turns upward instead of toggling between 0 and 180, so repeated presses keep turning the same way rather than unwinding back.
- The slab is the picker: pressing its coin grows the same element to cover the whole card while its neighbour is squeezed out and the list mounts inside. Choosing shrinks it back in place, and the open slab stays above its neighbour until its shrink finishes.
- The paying slab holds a round lot of its asset, such as 0.05 BTC or 1.5 ETH, and the receiving slab shows what that buys after the fee; reversing the arrow or changing either asset recalculates both sides.
- The stylesheet reads the standard semantic tokens (`card`, `foreground`, `border`, `ring`), inherits the project's UI font and keeps its `--swp-*` variables local to `.swp`, using Persian digits with `٬` and `٫` separators.
