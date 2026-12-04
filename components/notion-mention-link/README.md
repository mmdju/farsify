# Notion Mention Link

A link mention that opens a rich preview card on hover, with the card data supplied by you or by an optional same-origin endpoint.

- **Category:** Showcase
- **Interaction:** Hover / Focus / Click
- **Dependencies:** `clsx`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/notion-mention-link](https://farsifyui.ir/components/notion-mention-link)
- **Install ID:** `notion-mention-link`

## Install

```bash
npx shadcn@latest add @farsify/notion-mention-link
```

Or copy `components/notion-mention-link/notion-mention-link.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { NotionMentionLink } from "@/components/farsify/notion-mention-link";

export function DocsMention() {
  return (
    <p>
      راهنمای کامل توی{" "}
      <NotionMentionLink
        url="https://farsifyui.ir"
        placement="bottom"
        showSiteName={false}
        metadata={{
          url: "https://farsifyui.ir",
          title: "فارسی‌فای",
          siteName: "فارسی‌فای",
          domain: "farsifyui.ir",
          description: "کامپوننت‌های فارسی و راست‌به‌چپ ری‌اکت.",
        }}
      />{" "}
      هست.
    </p>
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `url` | `string` | `—` | — | Address the mention points to; a bare domain is given an https prefix. |
| `endpoint` | `string` | `—` | — | Optional same-origin route that returns the metadata JSON for `?url=` and proxies images for `?asset=1&url=`. |
| `metadata` | `NotionMentionLinkMetadata` | `—` | — | Card data to render without fetching; when set, it wins over anything loaded from the endpoint. |
| `prefetch` | `"mount" \| "hover"` (`mount` · `hover`) | `"mount"` | — | When the endpoint is asked for metadata, if an endpoint is set. |
| `openDelay` | `number` | `180` | — | How long the pointer or focus rests on the link before the card opens, in milliseconds. |
| `closeDelay` | `number` | `120` | — | How long the card waits after the pointer or focus leaves before closing, in milliseconds. |
| `previewWidth` | `number` | `310` | — | Card width in pixels; it shrinks on narrow screens. |
| `previewHeight` | `number` | `140` | — | Height of the card image in pixels; ignored when the metadata has no image. |
| `align` | `"start" \| "end"` (`start` · `end`) | `"start"` | — | Edge of the link the card lines up with, in the reading direction. |
| `placement` | `"auto" \| "top" \| "bottom"` (`auto` · `top` · `bottom`) | `"auto"` | — | Preferred side of the link for the card; `auto` flips to the side with room. |
| `showPreview` | `boolean` | `true` | — | Turn the hover card off and render only the inline mention. |
| `showFavicon` | `boolean` | `true` | — | Show the site favicon next to the mention and in the card footer. |
| `showSiteName` | `boolean` | `true` | — | Show the site name next to the title; hidden automatically when it equals the title. |
| `underline` | `boolean` | `true` | — | Underline the link title. |
| `onOpenChange` | `(open: boolean) => void` | `—` | — | Called whenever the card opens or closes. |
| `invalidLabel` | `string` | `"یه آدرس معتبر بذار."` | — | Text shown in place of the mention when the URL is not a valid website address. |
| `previewClassName` | `string` | `—` | — | Extra class for the card surface. |
| `autoPreview` | `boolean` | `false` | — | Site preview only: opens the card, holds it for a moment and closes it. |

## Tips

- The card opens on hover and on keyboard focus and closes with Escape, so a keyboard user can read it without a mouse.
- Without `metadata` and without an `endpoint` the mention falls back to the domain and the card becomes a compact domain chip, so the link never looks broken.
- `endpoint` must be same-origin. It receives `?url=` and answers with the metadata JSON, and its images are requested through `?asset=1&url=`.
- Item names, titles and descriptions come from your data, so wrapping a long name in a narrow column simply truncates it with an ellipsis.
- The card stays inside the viewport, flips to the side with room and its single fade is skipped under `prefers-reduced-motion`.
- Set the card side with `placement`; `auto` picks the side that has room and always keeps the card inside the viewport.
- When the title and the site name are the same, `showSiteName` hides the duplicate automatically.
- `showFavicon` and `underline` simplify the mention, and `onOpenChange` reports when the card opens or closes.

