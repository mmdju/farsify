# Jalali Desk Calendar

A Persian desk calendar with curling pages, a Saturday-first month picker and a seasonal ink landscape drawn in Canvas.

## Installation

After publication in the Farsify registry, install with the configured shadcn CLI.

```bash
npx shadcn@latest add @farsify/jalali-desk
```

For local use, copy `jalali-desk.tsx` and `jalali-desk.css` together. The component imports its stylesheet and uses React only.

## Usage

```tsx
"use client";

import { useState } from "react";
import { JalaliDesk } from "./jalali-desk";

export function AppointmentDate() {
  const [date, setDate] = useState("2026-03-21");

  return (
    <JalaliDesk
      value={date}
      onChange={setDate}
      ariaLabel="تاریخ نوبت"
    />
  );
}
```

For an uncontrolled picker, use `<JalaliDesk defaultValue="2026-03-21" />`. An empty `<JalaliDesk />` follows today until the first selection. Invalid date strings fall back to today. Use a valid IANA time zone.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | Optional | Controlled date as a Gregorian YYYY-MM-DD string. Update it from onChange. |
| `defaultValue` | `string` | Optional | Initial uncontrolled date in the same format. Omit it to start on today. |
| `onChange` | `(date: string) => void` | Optional | Receives a Gregorian YYYY-MM-DD string when the user chooses a different day. |
| `timeZone` | `string` | `Asia/Tehran` | IANA time zone used to determine today. Explicit dates keep their calendar day. |
| `showGregorian` | `boolean` | `true` | Show the Gregorian equivalent below the selected Persian date. |
| `animateLandscape` | `boolean` | `true` | Animate the ink landscape and seasonal transitions. Page turns remain interactive. |
| `showSoundToggle` | `boolean` | `true` | Show the sound control when Web Audio is available. Sound starts muted. |
| `showHint` | `boolean` | `true` | Show the short Persian interaction hint below the calendar. |
| `className` | `string` | Optional | Additional classes for the outer element. |
| `ariaLabel` | `string` | `Persian calendar` | Accessible group name. The built-in label is in Persian. |

## Interaction

Drag up for tomorrow or down for yesterday. A short pull returns to the current date. Open the month heading to browse without committing. Select a day to confirm or press Escape to cancel. The arrow buttons provide a tap alternative to dragging.

Left advances one day and Right goes back. In the month picker, Up and Down move by a week, Page Up and Page Down switch months, and Home and End jump to the first and last day of the month. Press Enter or Space to select the focused date. Opening the month picker moves focus to the selected day. Closing it restores focus to the heading.

## Rendering

The weekday, month, date and controls are available in the DOM. Canvas renders the illustration and moving sheet after mount. Use a browser with Persian calendar support in Intl and a font with Persian digits. The default Persian group label is translated in the props table. No images, fonts or external endpoints are requested by the component.

The scene pauses outside the viewport and in hidden tabs. Reduced motion disables the animated landscape and page movement. The optional page sound is generated only after the user enables it.
