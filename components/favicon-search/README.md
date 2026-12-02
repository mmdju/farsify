# Favicon Search

A search field that reads a website URL, extracts its domain, and fades that site's favicon into the field as you type.

- **Category:** Inputs
- **Interaction:** Typing / Keyboard
- **Dependencies:** `motion`, `lucide-react`
- **Live preview:** [https://farsifyui.ir/components/favicon-search](https://farsifyui.ir/components/favicon-search)
- **Install ID:** `favicon-search`

## Install

```bash
npx shadcn@latest add @farsify/favicon-search
```

Or copy `components/favicon-search/favicon-search.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { useState } from "react";
import { FaviconSearch } from "@/components/farsify/favicon-search";

export function SiteSearch() {
  const [value, setValue] = useState("");

  return (
    <FaviconSearch
      value={value}
      onChange={setValue}
      onSearch={(url, domain) => console.log(url, domain)}
    />
  );
}

// ---------- examples ----------
export function QuietField() {
  return (
    <FaviconSearch
      defaultValue="github.com"
      clearable={false}
      debounce={150}
      faviconSrc={(domain) => `/api/favicon?domain=${domain}`}
    />
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | — | — | Controlled value of the field. |
| `defaultValue` | `string` | `""` | — | Initial value in uncontrolled mode. |
| `onChange` | `(value: string) => void` | — | — | Called on every keystroke. |
| `onSearch` | `(value: string, domain: string \| null) => void` | — | — | Called on Enter with the current value and the extracted domain. |
| `faviconSrc` | `(domain: string, size: number) => string` | — | — | Custom favicon URL builder; replaces the default service. |
| `placeholder` | `string` | `"آدرس سایت رو بنویس…"` | — | Placeholder text. |
| `ariaLabel` | `string` | `"جست‌وجوی آدرس سایت"` | — | Accessible name of the input. |
| `clearable` | `boolean` | `true` | — | Shows the clear button when the field has text. |
| `faviconSize` | `16 \| 32 \| 64 \| 128` (`16` · `32` · `64` · `128`) | `64` | — | Requested favicon resolution, pixels. |
| `debounce` | `number` | `350` | — | Delay before the domain is read, milliseconds. |
| `className` | `string` | `""` | — | Extra class for the root. |
| `inputClassName` | `string` | `""` | — | Extra class for the input. |

## Tips

- The default favicon source is a third-party service; pass `faviconSrc` to serve icons from your own domain or to avoid the external request.
- The focus ring is a deliberate neutral gray, not the brand color, so the field stays quiet next to monochrome toolbars.
- In RTL the favicon sits at the start (right) and the clear button at the end (left); typed URLs stay readable without extra direction classes.
- The accessible name comes from `ariaLabel`; a placeholder alone is not a name, so keep it when you restyle the field.
- Use `value` and `onChange` for a controlled field; `defaultValue` is enough for an uncontrolled one.
