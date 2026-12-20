# Blob Card

A card with a fluid blob header and a softly rotating glow frame; four blurred blobs drift, pulse and lean toward the pointer, and the whole palette is generated from one hex color.

- **Category:** Cards & Surfaces
- **Interaction:** Pointer / Auto
- **Dependencies:** `clsx`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/blob-card](https://farsifyui.ir/components/blob-card)
- **Install ID:** `blob-card`

## Install

```bash
npx shadcn@latest add @farsify/blob-card
```

Or copy `components/blob-card/blob-card.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { BlobCard } from "@/components/farsify/blob-card";

export function PlanCard() {
  return (
    <BlobCard
      className="max-w-sm"
      color="#0ea5e9"
      header={
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">اشتراک حرفه‌ای</span>
          <span className="text-4xl font-bold">۹۹ هزار تومان</span>
        </div>
      }
    >
      <p className="px-8 py-6 text-sm leading-7">
        پرداخت یک‌باره، دسترسی همیشگی
      </p>
    </BlobCard>
  );
}

// ---------- نمونه‌های بیشتر ----------
export function Examples() {
  return (
    <>
      {/* کارت بدون حاشیهٔ متحرک */}
      <BlobCard
        glow={false}
        color="#e8227a"
        header={<span>پیشنهاد ویژه</span>}
      >
        <p className="px-8 py-6 text-sm leading-7">بدون حاشیهٔ متحرک</p>
      </BlobCard>

      {/* حباب‌های آرام برای کارت‌های تزئینی */}
      <BlobCard
        interactive={false}
        headerHeight={260}
        color="#10b981"
        header={<span>اشتراک تیمی</span>}
      >
        <p className="px-8 py-6 text-sm leading-7">
          حباب‌ها به نشانگر واکنش نمی‌دهند
        </p>
      </BlobCard>
    </>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `header` | `ReactNode` | — | — | Content rendered over the blob header, such as a title or price. |
| `children` | `ReactNode` | — | — | Content rendered below the header inside the card. |
| `headerHeight` | `number` | `224` | — | Height of the blob header area, in pixels. |
| `color` | `string` | `'#0ea5e9'` | — | Base color as a three- or six-digit hex value; the four blob shades and the glow colors are derived from it for both themes. Invalid values fall back to the default blue. |
| `glow` | `boolean` | `true` | — | Whether the rotating glow border behind the card is rendered. |
| `glowDuration` | `number` | `5` | — | Seconds for one full rotation of the glow; values below 0.5 are raised to 0.5. |
| `interactive` | `boolean` | `true` | — | Whether the blobs follow the pointer when it comes near the header; when off, they still drift. |
| `className` | `string` | — | — | Extra class for the outer wrapper. |

## Tips

- Pass `color` once and the component builds the light blob shades, the darker theme shades and the glow colors from that hue, so you do not need separate colors per theme.
- Text over the header sits directly on the blobs; keep it on `text-foreground` and avoid alpha text colors on Persian copy so contrast holds in both themes.
- The header wrapper clips its overflow: content taller than `headerHeight` is cut off, so raise `headerHeight` when you add more lines or larger type.
- Set `glow={false}` when many cards sit side by side, or raise `glowDuration` to slow the rotation down; the card layout does not change.
- Pointer following reaches 60 pixels outside the header, and dragging a finger moves the blobs on touch screens; with `prefers-reduced-motion` the drift, pulse, glow rotation and pointer following all stop.
