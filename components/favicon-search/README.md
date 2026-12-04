# Favicon Search

A search field that reads a website URL, extracts its domain, and fades that site's favicon into the field as you type.

- **Category:** Inputs
- **Interaction:** Typing / Keyboard
- **Dependencies:** `clsx`, `lucide-react`, `motion`, `tailwind-merge`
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

import { FaviconSearch } from "@/components/farsify/favicon-search";

export function SiteSearch() {
  return (
    <FaviconSearch
      size="lg"
      corner={16}
      onDomainChange={(domain) => console.log(domain)}
      onSearch={(value, domain) => console.log(domain, value)}
    />
  );
}

// ---------- نمونه‌های بیشتر ----------
export function QuietSearch() {
  return (
    <FaviconSearch
      clearable={false}
      debounce={500}
      placeholder="دامنه رو بچسبون"
    />
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | `—` | — | Controlled value of the field. |
| `defaultValue` | `string` | `""` | — | Initial value in uncontrolled mode. |
| `onChange` | `(value: string) => void` | `—` | — | Called on every keystroke. |
| `onSearch` | `(value: string, domain: string \| null) => void` | `—` | — | Called on Enter with the current value and the extracted domain. |
| `onDomainChange` | `(domain: string \| null) => void` | `—` | — | Called after the debounced domain is read; useful for forms and analytics. |
| `faviconSrc` | `(domain: string, size: number) => string` | `—` | — | Custom favicon URL builder; replaces the default service. |
| `placeholder` | `string` | `"آدرس سایت رو بنویس…"` | — | Placeholder text. |
| `ariaLabel` | `string` | `"جست‌وجوی آدرس سایت"` | — | Accessible name of the input. |
| `size` | `"sm" \| "md" \| "lg"` (`sm` · `md` · `lg`) | `"md"` | — | Field height and text size. |
| `corner` | `number` | `12` | — | Field corner radius, in pixels. |
| `surfaceColor` | `string` | `theme` | — | Field surface; follows the theme when omitted. |
| `textColor` | `string` | `theme` | — | Text and URL color; follows the theme when omitted. |
| `borderColor` | `string` | `theme` | — | Border color; follows the theme when omitted. |
| `clearable` | `boolean` | `true` | — | Shows the clear button when the field has text. |
| `faviconSize` | `16 \| 32 \| 64 \| 128` (`16` · `32` · `64` · `128`) | `64` | — | Requested favicon resolution, pixels. |
| `debounce` | `number` | `350` | — | Delay before the domain is read, milliseconds. |
| `disabled` | `boolean` | `false` | — | Disable the field and its typing. |
| `className` | `string` | `—` | — | Extra class for the root. |
| `inputClassName` | `string` | `—` | — | Extra class for the input. |
| `autoPreview` | `boolean` | `false` | — | Site preview only: types an address, waits for its favicon, then clears it. |

## Tips

- The default favicon comes from a third-party service; if it fails, two more sources and finally the domain's own `favicon.ico` are tried. Pass `faviconSrc` to skip both and serve icons from your own domain.
- The focus ring is a deliberate neutral gray, not the brand color, so the field stays quiet next to monochrome toolbars.
- In RTL the favicon sits at the start (right) and the clear button at the end (left); typed URLs stay readable without extra direction classes.
- The accessible name comes from `ariaLabel`; a placeholder alone is not a name, so keep it when you restyle the field.
- Use `value` and `onChange` for a controlled field; `defaultValue` is enough for an uncontrolled one.
- `onDomainChange` fires after the same debounce, so you can store the domain without a call on every keystroke.
- `size`, `corner` and the three colors fit the field into a toolbar; all three colors follow the theme by default.
- With `disabled` the typing and the clear button are off; good for a form that is submitting.

