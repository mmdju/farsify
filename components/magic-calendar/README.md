# Magic Calendar

A Jalali (Shamsi) month calendar whose marked days come alive: picking a Persian occasion turns the card into a themed scene and plays a small canvas celebration with optional sound, and birthdays or extra moments bring eighteen effects along.

- **Category:** Fields & Pickers
- **Interaction:** Click / Keyboard
- **Dependencies:** `motion`
- **Live preview:** [https://farsifyui.ir/components/magic-calendar](https://farsifyui.ir/components/magic-calendar)
- **Install ID:** `magic-calendar`

## Install

```bash
npx shadcn@latest add @farsify/magic-calendar
```

Or copy `components/magic-calendar/magic-calendar.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { MagicCalendar } from "@/components/farsify/magic-calendar";

export function PersianCalendar() {
  return (
    <MagicCalendar
      birthday={{ month: 9, day: 15, name: "سارا" }}
      moments={[
        {
          month: 7,
          day: 1,
          year: 1405,
          title: "جشن دلخواه",
          effect: "confetti",
          color: "#22c55e",
        },
      ]}
      volume={0.7}
    />
  );
}

// ---------- نمونه‌های استفاده ----------
export function Examples() {
  return (
    <>
      {/* فقط تقویم شمسی، بی‌صدا */}
      <MagicCalendar sound={false} />

      {/* گشتی خودکار میان مناسبت‌های سال */}
      <MagicCalendar autoplay />
    </>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `birthday` | `{ month: number; day: number; name?: string } \| null` | `null` | — | A birthday to celebrate with balloons, given in the Shamsi calendar; `month` is 1 to 12 and `day` must exist in that month. The optional `name` becomes part of the occasion title. |
| `moments` | `CalendarMoment[]` | `[]` | — | Extra occasions to celebrate on top of the built-in ones. Each entry takes a Shamsi `month` (1 to 12), `day`, an optional `year`, a `title`, an `effect` name and an optional `color`; omit `year` to repeat it every year. |
| `sound` | `boolean` | `true` | — | Play soft synthesised sounds for celebrations and interactions. Browsers keep audio silent until the first click or key press on the page. |
| `volume` | `number` | `0.8` | — | Loudness of the sound, from 0 to 1. |
| `autoplay` | `boolean` | `false` | — | When the card is in view, take a slow tour through the year's occasions; any click or key press stops it. |
| `className` | `string` | — | — | Extra class for the outer card. |

## Tips

- Months, weekdays and numbers are shown in Persian with the week starting on Saturday; `birthday` and `moments` use Shamsi months (1 to 12) and days, not Gregorian ones.
- Lunar occasions (the start of Ramadan, Eid al-Fitr, Eid al-Adha, Eid al-Ghadir, Mab'ath, Mid-Sha'ban and Father's Day) are tabled for the Shamsi years 1404 to 1408 (2025–2029). Outside that range add them with `moments`, because lunar dates move every year and can shift by a day with the moon sighting.
- Every effect has a matching scene by default — `snow`, `fireworks`, `confetti`, `hearts`, `bats`, `lights`, `colours`, `petals`, `balloons`, `prank`, `lanterns`, `crescent`, `candles`, `kites`, `eggs`, `bonfire`, `splash` and `glitter` — so a custom moment picks its backdrop from its `effect` name.
- With `prefers-reduced-motion` the scene stays, each effect is drawn once as a still frame and the animations become fades; the celebration still reads from the color, icon and title.
- Sound stays silent until the first pointer or key gesture, so `autoplay` only makes noise once someone uses the page; set `sound={false}` or lower `volume` for busy pages.
- The canvas loop stops when the card leaves the viewport or the tab is hidden; the calendar shows the current Shamsi date on first render and follows the device's local time zone.
