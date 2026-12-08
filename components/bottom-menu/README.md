# Bottom Menu

A bottom toolbar where every icon owns a small panel above it: notes and capture shortcuts, a search field with quick filters, notification categories, account links, and a theme switch. Moving between icons morphs the panel's width and height while the old content blurs out and the new one sharpens in.

- **Category:** Navigation
- **Interaction:** Click / Outside click / Keyboard
- **Dependencies:** `motion`, `lucide-react`
- **Live preview:** [https://farsifyui.ir/components/bottom-menu](https://farsifyui.ir/components/bottom-menu)
- **Install ID:** `bottom-menu`

## Install

```bash
npx shadcn@latest add @farsify/bottom-menu
```

Or copy `components/bottom-menu/bottom-menu.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { BottomMenu } from "@/components/farsify/bottom-menu";

export function AppDock() {
  return (
    <div className="fixed inset-x-0 bottom-0 flex justify-center pb-4">
      <BottomMenu />
    </div>
  );
}

// ---------- نمونه‌های استفاده ----------
export function Examples() {
  return (
    <>
      {/* نوار در یک کارت، نه کلِ صفحه */}
      <div className="relative h-64 overflow-hidden rounded-2xl border border-neutral-200">
        <div className="absolute inset-x-0 bottom-3 flex justify-center">
          <BottomMenu />
        </div>
      </div>
    </>
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `autoPreview` | `boolean` | `false` | — | Site preview only — the toolbar tours its own panels and closes again. Leave it off in normal use. |
| `accentColor` | `string` | `""` | — | Tint of the active icon and the picked theme row; mixed into the page, so any accent stays readable in both themes. |
| `mainNav` | `{ view: BottomMenuView; label: string; icon?: LucideIcon }[]` | `MAIN_NAV` | — | Buttons of the bottom bar in order; each icon is optional and falls back to the default icon of its panel. |
| `homeItems` | `{ text: string; icon?: LucideIcon }[]` | `HOME_ITEMS` | — | Rows of the add panel, each with optional icon. |
| `searchOptions` | `{ text: string; icon?: LucideIcon }[]` | `SEARCH_OPTIONS` | — | Quick filter buttons that sit under the search field. |
| `notificationTypes` | `string[]` | `NOTIFICATION_TYPES` | — | Category rows of the notifications panel. |
| `profileLinks` | `string[]` | `PROFILE_LINKS` | — | Links listed in the account panel above the logout button. |
| `themeOptions` | `{ key: BottomMenuTheme; text: string; icon?: LucideIcon }[]` | `THEME_OPTIONS` | — | Choices of the theme panel; `key` is the theme that row selects. |
| `searchPlaceholder` | `string` | `"جستجو…"` | — | Placeholder text of the search field. |
| `searchLabel` | `string` | `"جستجو"` | — | Accessible name of the search field. |
| `logoutLabel` | `string` | `"خروج"` | — | Text of the logout button at the bottom of the account panel. |
| `view` | `BottomMenuState` (`default` · `home` · `search` · `notifications` · `profile` · `theme`) | — | — | Controlled open panel; when passed, the bar buttons no longer change the panel on their own. |
| `defaultView` | `BottomMenuState` (`default` · `home` · `search` · `notifications` · `profile` · `theme`) | `"default"` | — | Panel open on the first render in uncontrolled mode; the closed bar by default. |
| `onViewChange` | `(view: BottomMenuState) => void` | — | — | Called with every request to open or close a panel, including an outside click or Escape. |
| `theme` | `BottomMenuTheme` (`light` · `dark` · `system`) | — | — | Controlled selected theme; pass it together with `onThemeChange`. |
| `defaultTheme` | `BottomMenuTheme` (`light` · `dark` · `system`) | `"light"` | — | Theme selected on the first render in uncontrolled mode; light by default. |
| `onThemeChange` | `(theme: BottomMenuTheme) => void` | — | — | Called with the theme the user picks. |
| `surfaceColor` | `string` | `""` | — | Background color of the bar and its panels; empty keeps the theme color. |
| `textColor` | `string` | `""` | — | Text color of the bar and its panels; empty keeps the theme color. |
| `mutedColor` | `string` | `""` | — | Color of the inactive labels and icons; empty keeps the theme color. |
| `radius` | `number` | `18` | — | Corner radius of the bar and its panels in px. |
| `ariaLabel` | `string` | `"منوی پایین"` | — | Accessible name of the whole menu group. |
| `toolbarLabel` | `string` | `"منوی پایین"` | — | Accessible name of the toolbar itself. |
| `className` | `string` | `""` | — | Extra class for the root wrapper. |

## Tips

- Place it at the bottom of a screen: the panel opens upwards from the bar, so the component needs free space above it.
- Every panel is described at the top of the file as a plain array, so changing labels, icons or adding a sixth icon is a data edit rather than a JSX edit.
- The panel measures itself with a hidden copy of the content, so the size animation needs no measuring library and no explicit widths from you.
- Colors are shadcn tokens (`background`, `border`, `muted`, `accent`, `foreground`, `destructive`), so it follows the project's light and dark themes with no extra wiring.
- The theme row only highlights the choice in its own state; connect it to your theme provider when you want the click to change the site.
- The panel closes on Escape as well as on an outside click, so the bar never traps the keyboard.

