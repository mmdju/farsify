# Save Button

A save button that owns its own state: a muted saving face with a spinning badge, then a green tick when the save lands, then back to idle.

- **Category:** Buttons & Triggers
- **Interaction:** Click / Keyboard
- **Dependencies:** `clsx`, `lucide-react`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/save-button](https://farsifyui.ir/components/save-button)
- **Install ID:** `save-button`

## Install

```bash
npx shadcn@latest add @farsify/save-button
```

Or copy `components/save-button/save-button.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { SaveButton } from "@/components/farsify/save-button";

export function SettingsRow() {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="min-w-0 truncate text-sm">تغییراتِ پروفایل</span>
      <SaveButton onSave={saveProfile} ariaLabel="ذخیرهٔ تغییرات" />
    </div>
  );
}

// ---------- نمونه‌های استفاده ----------
export function Examples() {
  return (
    <>
      {/* زمان‌بندیِ دلخواه: لودینگ تا settle شدنِ پرامیس */}
      <SaveButton onSave={upload} loadingLabel="در حال ارسال" successLabel="ارسال شد" />

      {/* رنگِ تیک را عوض کن (هر مقدارِ CSS قبول است) */}
      <SaveButton successColor="#e11d48" onSave={save} />

      {/* وقتی ذخیره مجاز نیست */}
      <SaveButton disabled />
    </>
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `onSave` | `() => void \| Promise<void>` | — | — | Called when the button is pressed. Return a promise and the loading state lasts exactly until it settles; a rejection returns the button to idle. |
| `idleLabel` | `string` | `'Save'` | — | Label in the idle state. |
| `loadingLabel` | `string` | `'Saving'` | — | Label while the save is running. |
| `successLabel` | `string` | `'Saved'` | — | Label after a successful save. |
| `loadingMs` | `number` | `1200` | — | How long the loading state lasts when `onSave` returns nothing. |
| `successMs` | `number` | `2000` | — | How long the success state stays before the button returns to idle, milliseconds. |
| `backgroundColor` | `string` | `'#232323'` | — | Button surface. |
| `textColor` | `string` | `'#fafafa'` | — | Label and icon color. |
| `successColor` | `string` | `'#22c55e'` | — | Badge color in the success state. |
| `disabled` | `boolean` | `false` | — | Dims the button and blocks input. |
| `autoPreview` | `boolean` | `false` | — | Demo mode — the button saves, shows the tick and repeats by itself. Leave it off in normal use; `onSave` never fires while it runs. |
| `ariaLabel` | `string` | — | — | Accessible name, for when you do not want the visible label alone to name the button. |
| `className` | `string` | — | — | Extra class for the root wrapper. |
| `errorLabel` | `string` | `'Not saved'` | — | Label shown when `onSave` rejects. |
| `errorColor` | `string` | `'#e5484d'` | — | Badge color in the error state. |
| `icon` | `LucideIcon` | — | — | Icon of the success badge; leave it out to keep the default tick. |
| `radius` | `number` | — | — | Corner rounding of the button, in px; omit it to keep a fully pill shape. |
| `paddingX` | `number` | — | — | Horizontal padding inside the button, in px; omit it to keep the `px-8` default. |
| `minWidth` | `number` | — | — | Minimum button width in px; omit it to keep the `min-w-36` default. |
| `onError` | `(error: unknown) => void` | — | — | Called with the rejection reason when `onSave` fails. |

## Tips

- Return a promise from `onSave` and the loading state lasts exactly as long as the request; the built-in timer is only a stand-in for prototypes.
- A rejected promise drops the button back to idle without a success flash. Show the error yourself from inside `onSave`.
- The labels animate word by word, never letter by letter: splitting Persian letters across elements breaks their joining.
- Colors default to the neutral dark pill; `backgroundColor` and `textColor` accept any CSS color, a theme variable included.
- The badge sits on the inline-end corner and its ring separates it from the page, so keep the badge inside the root wrapper when you restyle it.

