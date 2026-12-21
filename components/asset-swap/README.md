# Asset Swap

Two stacked cards for swapping assets: the arrow button swaps payer and receiver, and tapping either card opens the asset list in place so you can pick another.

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
<AssetSwap
  assets="crypto"
  defaultPair={["ETH", "BTC"]}
  feePercent={0.5}
  width={340}
  corner={24}
  bounce={45}
  onChange={(selection) => console.log(selection)}
/>
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `assets` | `"crypto" \| "currency"` (`crypto` · `currency`) | `'currency'` | — | The asset set: five currencies or five cryptocurrencies; changing it swaps the starting pair. |
| `defaultPair` | `[string, string]` | — | — | Preferred starting pair as `[pay, receive]`; if invalid, the set's own pair is used. |
| `defaultReversed` | `boolean` | `false` | — | Start with the arrow flipped so the bottom card pays. |
| `feePercent` | `number` | `0.3` | — | Fee from the receiving side, percent between 0 and 100; `0.3` means 0.3 percent. |
| `bounce` | `number` | `30` | — | How much the arrow overshoots as it turns, between 0 and 100. |
| `corner` | `number` | `20` | — | Corner radius of the cards in pixels; the arrow button follows it up to 20 pixels. |
| `width` | `number` | `300` | — | Card width in pixels; at least 240 and it narrows on narrower frames. |
| `payLabel` | `string` | `'You pay'` | — | Label of the paying card and the title of the list opened from it. |
| `receiveLabel` | `string` | `'You receive'` | — | Label of the receiving card and the title of the list opened from it. |
| `ariaLabel` | `string` | `'Asset swap'` | — | Accessible name of the swap group. |
| `onChange` | `(selection: AssetSwapSelection) => void` | — | — | Runs after the arrow flips or an asset is chosen with the symbols, amounts and paying direction. |
| `className` | `string` | — | — | Extra class on the card. |
| `autoPreview` | `boolean` | `false` | — | Demo mode - opens the list, picks another asset and flips the arrow. Leave it off in normal use. |

## Tips

- To start with a specific pair, pass `defaultPair={["USD", "EUR"]}` (or choose a crypto pair with `assets="crypto"`); an invalid pair falls back to the set's default pair.
- Pass `feePercent` from 0 to 100; `0.3` deducts 0.3 percent from the receiving side.
- With `defaultReversed` the bottom card starts as the payer; use the arrow to change it at runtime.
- Choosing the asset already on the other card swaps the two cards so you never have the same asset twice.
- Wire `onChange` to keep the pay and receive amounts in your form or app logic.

