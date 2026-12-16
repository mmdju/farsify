# Set Timer

A timer that morphs in place: a small pill opens a minutes wheel, the wheel rolls into a running countdown whose border drains with the remaining time, and it can be paused or cancelled without leaving the same surface.

- **Category:** Fields & Pickers
- **Interaction:** Click / Drag / Scroll / Keyboard
- **Dependencies:** `@ncdai/react-wheel-picker`, `clsx`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/set-timer](https://farsifyui.ir/components/set-timer)
- **Install ID:** `set-timer`

## Install

```bash
npx shadcn@latest add @farsify/set-timer
```

Or copy `components/set-timer/set-timer.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { SetTimer } from "@/components/farsify/set-timer";

export function FocusToolbar() {
  return (
    <div className="flex min-h-72 items-center justify-center rounded-2xl bg-neutral-950">
      <SetTimer />
    </div>
  );
}

// ---------- نمونه‌های استفاده ----------
export function Examples() {
  return (
    <>
      {/* روی زمینهٔ روشن هم سطحِ زغالی خودش را نگه می‌دارد */}
      <div className="rounded-2xl bg-neutral-100 p-10">
        <SetTimer />
      </div>
    </>
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `autoPreview` | `boolean` | `false` | — | Demo mode — the timer opens the wheel, rolls it and runs, then cancels. Leave it off in normal use. |
| `progressColor` | `string` | `'#ff9f0a'` | — | Color of the countdown ring, the pause face and the minute highlight. |
| `surfaceColor` | `string` | `'#2c2c2c'` | — | The surface behind the whole timer; any CSS color works and the text flips to stay readable on it. |
| `goColor` | `string` | `'#34c759'` | — | Green of the start and resume buttons; on a light surface it darkens so the label stays readable. |
| `minMinutes` | `number` | `1` | — | Lowest minute the wheel offers; clamped to at least 1. |
| `maxMinutes` | `number` | `60` | — | Highest minute the wheel offers; never below `minMinutes`. |
| `defaultMinutes` | `number` | `5` | — | Minute the wheel opens on and the value the automatic preview resets to each round; clamped into range. |
| `labels` | `{ idle?: string; start?: string; pause?: string; resume?: string; cancel?: string; minute?: string; remaining?: string; paused?: string }` | `{ idle: "Set a timer", start: "Start", pause: "Pause", resume: "Resume", cancel: "Cancel", minute: "minute", remaining: "{time} left", paused: ", paused" }` | — | Text of every face plus the accessible countdown text; `{time}` in `remaining` is filled with the time left. |
| `ariaLabel` | `string` | `'Timer'` | — | Accessible name of the timer surface. |
| `onStart` | `() => void` | — | — | Called when start is pressed and the countdown begins. |
| `onPause` | `() => void` | — | — | Called when a running countdown is paused. |
| `onResume` | `() => void` | — | — | Called when a paused countdown continues. |
| `onCancel` | `() => void` | — | — | Called when cancel is pressed and the surface returns to the compact pill. |
| `onComplete` | `() => void` | — | — | Called when the countdown reaches zero; the automatic preview does not call it. |
| `className` | `string` | — | — | Extra class for the root surface. |

## Tips

- The minutes wheel is `@ncdai/react-wheel-picker`; the component imports its stylesheet itself, so the package has to be installed in the project.
- All four faces are one surface that animates its width, height and radius, so nothing jumps when the timer opens, runs or resets.
- The wheel loops infinitely and the minutes stay between 1 and 60; those bounds live in the file, not in props.
- Numbers are Persian digits through `toFaDigits`, including the countdown and the accessible label.
- Colors are fixed to the dark charcoal surface with an orange progress ring and a green start button, so the timer reads the same in light and dark themes.

