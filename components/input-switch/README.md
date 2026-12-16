# Input Switch

A pill-shaped prompt input whose small side button cycles through prompt presets, each bringing its own icon and a word-by-word animated Persian placeholder; the arrow button and Enter hand the typed value over.

- **Category:** Fields & Pickers
- **Interaction:** Click / Keyboard
- **Dependencies:** `clsx`, `lucide-react`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/input-switch](https://farsifyui.ir/components/input-switch)
- **Install ID:** `input-switch`

## Install

```bash
npx shadcn@latest add @farsify/input-switch
```

Or copy `components/input-switch/input-switch.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { InputSwitch } from "@/components/farsify/input-switch";

export function PromptBar() {
  return <InputSwitch onSubmit={(value) => console.log(value)} />;
}

// ---------- پیشنهادهای خودت با آیکن ----------
export function CustomPrompts() {
  return (
    <InputSwitch
      options={[
        { text: "یه ایده بده برای...", icon: Lightbulb },
        { text: "کد برای چی بزنم؟", icon: Code },
      ]}
      defaultOption={1}
      pillColor="var(--color-brand)"
      textColor="#ffffff"
      onSubmit={(value) => sendToModel(value)}
    />
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `options` | `InputSwitchOption[]` | — | — | Prompt presets to cycle through; each entry has a `text` and an optional lucide `icon`. Defaults to a search and an image-generation preset. |
| `defaultOption` | `number` | `0` | — | Which preset starts active; clamped into range. |
| `activeOption` | `number` | — | — | Controlled preset index; without it the bar keeps its own state and `defaultOption` is just the starting point. |
| `onOptionChange` | `(index: number) => void` | — | — | Called with the next preset index when the side button is pressed. |
| `value` | `string` | — | — | Controlled typed value; without it the input keeps its own text. |
| `onChange` | `(value: string) => void` | — | — | Called with the typed text on every keystroke. |
| `onSubmit` | `(value: string) => void` | — | — | Called with the typed value when Enter is pressed inside the input or the end-side arrow is clicked. |
| `pillColor` | `string` | `'#232323'` | — | The pill surface. |
| `buttonColor` | `string` | `'#3a3a3a'` | — | The two round buttons: the preset cycler and submit. |
| `buttonTextColor` | `string` | `'#fafafa'` | — | Icons inside the round buttons. |
| `textColor` | `string` | `'#fafafa'` | — | Typed text and the cycle chevrons. |
| `placeholderColor` | `string` | — | — | Placeholder hint; an empty value derives a matte mix of the text and pill colors. |
| `className` | `string` | — | — | Extra class for the root pill. |
| `suggestions` | `string[]` | — | — | Plain-text presets to cycle through, without icons; `options` wins over it, and with neither the two built-in presets remain. |
| `placeholder` | `string` | — | — | A fixed placeholder instead of the cycling presets; leave it out to keep the usual rotation. |
| `submitLabel` | `string` | `'Send'` | — | Accessible name of the arrow button, which shows no text of its own. |
| `cycleLabel` | `string` | `'Cycle suggestion'` | — | Prefix of the accessible name on the preset-cycle button, followed by the active preset. |
| `radius` | `number` | — | — | Corner rounding of the bar, in px; omit it to keep a fully pill shape. |
| `height` | `number` | — | — | Height of the bar in px; omit it to keep the natural 48px height. |
| `disabled` | `boolean` | `false` | — | Turns off cycling, typing and submitting, and dims the bar. |
| `ariaLabel` | `string` | — | — | Accessible name of the field; without it the active preset's text is used. |

## Tips

- This is an AI-style prompt bar: the small button on the start side cycles through presets, each with its own icon and animated placeholder.
- Keep every preset short; the placeholder animates word by word and a long text is clipped rather than wrapped.
- Hand the submitted value to `onSubmit`; both the arrow button and the Enter key deliver it, and the value stays internal so you do not manage state.
- Icons come from lucide-react through the `options` prop — pass your own per preset or leave one out to fall back to the sparkles.
- Under `prefers-reduced-motion` the cascades, blurs and taps become instant swaps; the cycling and submitting logic stays intact.

