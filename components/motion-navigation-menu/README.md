# Motion Navigation Menu

A compound navigation menu whose panels share one spring-resized container, with a highlight pill that glides between hovered items, direction-aware panel transitions that follow the page direction, and an arrow indicator under the open trigger.

- **Category:** Menus & Navbars
- **Interaction:** Hover / Click / Keyboard
- **Dependencies:** `clsx`, `lucide-react`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/motion-navigation-menu](https://farsifyui.ir/components/motion-navigation-menu)
- **Install ID:** `motion-navigation-menu`

## Install

```bash
npx shadcn@latest add @farsify/motion-navigation-menu
```

Or copy `components/motion-navigation-menu/motion-navigation-menu.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { useState } from "react";
import {
  MotionNavigationMenu,
  MotionNavigationMenuContent,
  MotionNavigationMenuIndicator,
  MotionNavigationMenuItem,
  MotionNavigationMenuLink,
  MotionNavigationMenuList,
  MotionNavigationMenuTrigger,
  motionNavigationMenuTriggerStyle,
} from "@/components/farsify/motion-navigation-menu";

const topLevelLink = `${motionNavigationMenuTriggerStyle()} flex-row`;

export function SiteHeader() {
  const [open, setOpen] = useState("");

  return (
    <div className="rounded-2xl border border-border bg-card p-1.5">
      <MotionNavigationMenu
        aria-label="ناوبری اصلی"
        value={open}
        onValueChange={setOpen}
      >
        <MotionNavigationMenuList>
          <MotionNavigationMenuItem value="products">
            <MotionNavigationMenuTrigger>محصولات</MotionNavigationMenuTrigger>
            <MotionNavigationMenuContent className="w-[min(21rem,calc(100vw-2.5rem))]">
              <div className="grid grid-cols-2 gap-1">
                <MotionNavigationMenuLink href="/analytics" className="gap-0.5">
                  <span className="text-sm font-medium leading-5">
                    تحلیل داده
                  </span>
                  <span className="text-[13px] leading-5 text-muted-foreground">
                    جریان داده‌ها را ببین
                  </span>
                </MotionNavigationMenuLink>
                <MotionNavigationMenuLink
                  href="/automation"
                  className="gap-0.5"
                >
                  <span className="text-sm font-medium leading-5">
                    اتوماسیون کارها
                  </span>
                  <span className="text-[13px] leading-5 text-muted-foreground">
                    کارهای تکراری را حذف کن
                  </span>
                </MotionNavigationMenuLink>
              </div>
            </MotionNavigationMenuContent>
          </MotionNavigationMenuItem>

          <MotionNavigationMenuItem value="resources">
            <MotionNavigationMenuTrigger>منابع</MotionNavigationMenuTrigger>
            <MotionNavigationMenuContent className="w-64">
              <MotionNavigationMenuLink href="/blog" className="gap-0.5">
                <span className="text-sm font-medium leading-5">وبلاگ</span>
                <span className="text-[13px] leading-5 text-muted-foreground">
                  تازه‌ترین مقاله‌ها را بخوان
                </span>
              </MotionNavigationMenuLink>
            </MotionNavigationMenuContent>
          </MotionNavigationMenuItem>

          <MotionNavigationMenuItem>
            <MotionNavigationMenuLink href="/pricing" className={topLevelLink}>
              قیمت‌ها
            </MotionNavigationMenuLink>
          </MotionNavigationMenuItem>

          <MotionNavigationMenuIndicator />
        </MotionNavigationMenuList>
      </MotionNavigationMenu>
    </div>
  );
}

// ---------- نمونه‌های بیشتر ----------
export function UncontrolledMenu() {
  return (
    <MotionNavigationMenu aria-label="ناوبری اصلی" viewport={false}>
      <MotionNavigationMenuList highlightClassName="bg-primary/10 rounded-lg">
        <MotionNavigationMenuItem value="blog">
          <MotionNavigationMenuTrigger>وبلاگ</MotionNavigationMenuTrigger>
          <MotionNavigationMenuContent highlightClassName="bg-primary/10 rounded-lg ring-1 ring-primary/15">
            <MotionNavigationMenuLink href="/blog" className="gap-0.5">
              <span className="text-sm font-medium leading-5">
                تازه‌ترین نوشته‌ها
              </span>
              <span className="text-[13px] leading-5 text-muted-foreground">
                از تجربه‌های تیم بخوان
              </span>
            </MotionNavigationMenuLink>
          </MotionNavigationMenuContent>
        </MotionNavigationMenuItem>
      </MotionNavigationMenuList>
    </MotionNavigationMenu>
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | — | — | The menu content, normally a `MotionNavigationMenuList` holding items, triggers, content panels, links and the optional indicator. |
| `viewport` | `boolean` | `true` | — | Renders open content inside one shared container that springs between panel sizes; when false, each panel is positioned relative to its own item and sizes itself. |
| `viewportClassName` | `string` | — | — | Extra class for the shared viewport panel; only applies when `viewport` is on. |
| `springBounce` | `number` | `0` | — | Bounce of the spring used for viewport resizing, panel transitions and the indicator. |
| `springStiffness` | `number` | `350` | — | Stiffness of the spring used for viewport resizing, panel transitions and the indicator. |
| `springDamping` | `number` | `32` | — | Damping of the spring used for viewport resizing, panel transitions and the indicator. |
| `value` | `string` | — | — | Controlled value of the open item; pass an empty string to close the menu. Omit it to let the menu keep its own state. |
| `onValueChange` | `(value: string) => void` | — | — | Called with the new open item's value whenever it changes, or with an empty string when the menu closes. |
| `className` | `string` | — | — | Extra class for the root `nav` element. |

## Subcomponents

### MotionNavigationMenuList

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | Extra class for the list; useful for tightening `gap` on narrow screens. |
| `highlightClassName` | `string` | Extra class for the hover highlight that glides behind the triggers; merges over `bg-accent rounded-md`. |

### MotionNavigationMenuItem

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Unique identifier for an item that pairs a trigger with content. Leave it off for a plain top-level link. |
| `className` | `string` | Extra class for the list item. |

### MotionNavigationMenuTrigger

Accepts standard `<button>` props, including `className` and `children`, and sets `type="button"`, `aria-expanded` and the open/closed data state itself.

### MotionNavigationMenuContent

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | Extra class for the padded content wrapper inside the panel; width utilities belong here so the shared viewport measures them. |
| `highlightClassName` | `string` | Extra class for the hover highlight that glides behind the links; merges over `bg-accent rounded-sm`. |
| `innerClassName` | `string` | Extra class for the inner wrapper around the content children. |
| `children` | `ReactNode` | The links or content shown when the parent item is open. |

### MotionNavigationMenuLink

Accepts standard `<a>` props, including `href`, `className` and `children`. Clicking a link closes the menu unless the event's default is prevented.

### MotionNavigationMenuIndicator

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | Extra class for the arrow indicator. |

Place it directly inside `MotionNavigationMenuList`; it is an absolutely positioned list item and does not affect the row layout.

### motionNavigationMenuTriggerStyle

A helper that returns the trigger's base class string. Use it on top-level `MotionNavigationMenuLink` items so they match the triggers; add `flex-row` to cancel the link's column layout.

## Tips

- Pass `value` with `onValueChange` to control which item is open, or omit both and let the menu remember it; an empty string closes the menu.
- A `MotionNavigationMenuItem` needs a `value` when it pairs a trigger with content; leave `value` off when the item is a plain top-level link.
- The list and content highlights default to `bg-accent`, which reads best on a `bg-card` or `bg-popover` surface; pass `highlightClassName` to the list or content when the menu sits on another background.
- With `viewport` on, content is measured to size the shared panel, so put fixed widths on the content's `className` — for example `w-[min(21rem,calc(100vw-2.5rem))]` — rather than on the grid inside it.
- Place `MotionNavigationMenuIndicator` directly inside the list; it follows the open trigger in both viewport modes and stays hidden while nothing is open.
- Keyboard: `ArrowDown` and `ArrowUp` move focus from a trigger into its panel, and `Escape` closes the panel and returns focus to the trigger. With `prefers-reduced-motion`, springs are replaced by instant changes.
