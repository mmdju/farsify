# Notion Mention Link

A Notion-style link mention that opens a rich preview card on hover, with the card data supplied by you or by an optional same-origin endpoint.

- **Category:** Showcase
- **Interaction:** Hover / Focus / Click
- **Dependencies:** `motion`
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

import {
  NotionMentionLink,
  type NotionMentionLinkMetadata,
} from "@/components/farsify/notion-mention-link";

const site: NotionMentionLinkMetadata = {
  url: "https://desengs.com",
  title: "دِزِنگس، دفترچهٔ طراحی محصول",
  description: "یادداشت‌ها، الگوها و قطعه‌های آماده برای ساختن رابط‌های فارسی.",
  siteName: "Desengs",
  domain: "desengs.com",
  image: "/previews/desengs.png",
  favicon: "/icons/desengs.png",
};

export function Notes() {
  return (
    <p className="leading-8">
      امروز داشتم اینو می‌خوندم و یه بخشش دقیقاً همون چیزی بود که دنبالش بودم:{" "}
      <NotionMentionLink url={site.url} metadata={site} />
    </p>
  );
}

export function BareLinks() {
  return (
    <p className="leading-8">
      با یه نگاه به{" "}
      <NotionMentionLink url="desengs.com" />
      {" "}بقیه‌اش رو هم پیدا می‌کنی.
    </p>
  );
}
```

### Wiring an endpoint

The card can fill itself from your own route instead of a `metadata` prop. The route must be same-origin and answer `?url=` with the metadata JSON; the component asks for images through `?asset=1&url=` so they stay on your domain. A minimal Next.js route:

```ts
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");
  if (!url) return NextResponse.json({ error: "url is required" }, { status: 400 });

  const page = await fetch(url, { headers: { accept: "text/html" } });
  const html = await page.text();
  const title = html.match(/<meta property="og:title" content="([^"]+)"/)?.[1] ?? url;

  return NextResponse.json({
    url,
    title,
    siteName: new URL(url).hostname.replace(/^www\./, ""),
    domain: new URL(url).hostname.replace(/^www\./, ""),
  });
}
```

Then pass the route path:

```tsx
<NotionMentionLink url="https://desengs.com" endpoint="/api/link-preview" />
```

Fetching the remote page and filtering its images is up to your route, so validate the URL there before opening it.

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `url` | `string` | n/a | Yes | Address the mention points to; a bare domain is given an https prefix. |
| `endpoint` | `string` | n/a | n/a | Optional same-origin route that returns the metadata JSON for `?url=` and proxies images for `?asset=1&url=`. |
| `metadata` | `NotionMentionLinkMetadata` | n/a | n/a | Card data to render without fetching; when set, it wins over anything loaded from the endpoint. |
| `prefetch` | `"mount" \| "hover"` (`mount` · `hover`) | `"mount"` | n/a | When the endpoint is asked for metadata, if an endpoint is set. |
| `openDelay` | `number` | `180` | n/a | How long the pointer or focus rests on the link before the card opens, in milliseconds. |
| `closeDelay` | `number` | `120` | n/a | How long the card waits after the pointer or focus leaves before closing, in milliseconds. |
| `previewWidth` | `number` | `310` | n/a | Card width in pixels; it shrinks on narrow screens. |
| `previewHeight` | `number` | `140` | n/a | Height of the card image in pixels; ignored when the metadata has no image. |
| `align` | `"start" \| "end"` (`start` · `end`) | `"start"` | n/a | Edge of the link the card lines up with, in the reading direction. |
| `showPreview` | `boolean` | `true` | n/a | Turn the hover card off and render only the inline mention. |
| `invalidLabel` | `string` | `یه آدرس معتبر بذار.` | n/a | Text shown in place of the mention when the URL is not a valid website address. |
| `previewClassName` | `string` | n/a | n/a | Extra class for the card surface. |

`metadata` takes `url`, `title`, `description`, `siteName`, `domain`, `image` and `favicon`. Only `url`, `title`, `siteName` and `domain` are required.

## Tips

- The card opens on hover and on keyboard focus and closes with Escape, so a keyboard user can read it without a mouse.
- Without `metadata` and without an `endpoint` the mention falls back to the domain and the card becomes a compact domain chip, so the link never looks broken.
- `endpoint` must be same-origin. It receives `?url=` and answers with the metadata JSON, and its images are requested through `?asset=1&url=`.
- Item names, titles and descriptions come from your data, so wrapping a long name in a narrow column simply truncates it with an ellipsis.
- The card stays inside the viewport, flips above the link when the space below is short, and its single fade is skipped under `prefers-reduced-motion`.
