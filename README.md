<div align="center">

![Farsify](assets/readme/banner.jpg)

# Farsify

**95 components** for Persian, right-to-left React interfaces.

Every one is a source file you copy into your project and own from then on — plus a CSS file when the component needs one.
No package of our own to install, no build step, no link back to this site.

The repository also ships five complete Persian websites under [`sites/`](sites/README.md), licensed under MIT with Attribution.

[![License](https://img.shields.io/badge/license-FCL%201.0-0b0b0b?style=flat-square)](LICENSE.md)
[![Components](https://img.shields.io/badge/components-95-0b0b0b?style=flat-square)](components/README.md)
[![React](https://img.shields.io/badge/React-19-0b0b0b?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Live](https://img.shields.io/badge/live%20previews-farsifyui.ir-0b0b0b?style=flat-square)](https://farsifyui.ir)

[Live previews](https://farsifyui.ir) · [Component index](components/README.md) · [Premade sites](sites/README.md) · [Contributing](CONTRIBUTING.md) · [License](LICENSE.md)

</div>

![Component demos](assets/readme/hero.webp)

## What's included

<div align="center">

| Family | Category | ID | Count | Examples |
| --- | --- | --- | --- | --- |
| Controls & Actions | Fields & Pickers | `fields-pickers` | 9 | `input-switch`, `otp`, `day-picker`, `set-timer` |
| Controls & Actions | Sliders & Dials | `sliders-dials` | 6 | `wake-slider`, `comet-dial`, `scrub-field`, `slosh-gauge` |
| Controls & Actions | Toggles & Selectors | `toggles-selectors` | 6 | `squish-switch`, `jelly-radio`, `peek-rating`, `theme-selector` |
| Controls & Actions | Buttons & Triggers | `buttons-triggers` | 7 | `magnet`, `save-button`, `scan-document`, `slingshot` |
| Controls & Actions | Confirm & Destructive | `confirm-destructive` | 5 | `hold-button`, `fuse-button`, `delete-button`, `countdown-delete` |
| Controls & Actions | Status & Notifications | `status-notifications` | 7 | `status-mark`, `lattice-loader`, `toast-stack`, `notification-bell` |
| Navigation & Structure | Menus & Navbars | `menus-navbars` | 6 | `gooey-nav`, `filter-menu`, `pop-menu`, `bottom-menu` |
| Navigation & Structure | Sidebars & Trees | `sidebars-trees` | 5 | `hook-sidebar`, `bounce-sidebar`, `file-tree`, `rail-toc` |
| Navigation & Structure | Tabs & Flows | `tabs-flows` | 3 | `rubber-segment`, `discrete-tabs`, `stepper` |
| Display & Showcase | Cards & Surfaces | `cards-surfaces` | 10 | `tilted-card`, `context-meter`, `asset-swap`, `voice-call` |
| Display & Showcase | Carousels & Decks | `carousels-decks` | 6 | `carousel`, `card-deck`, `card-swap`, `depth-carousel` |
| Display & Showcase | Galleries & Walls | `galleries-walls` | 7 | `accordion-gallery`, `drift-wall`, `chroma-grid`, `scroll-panels` |
| Display & Showcase | 3D Objects & Glass | `objects-3d` | 5 | `folder`, `package-box`, `bookshelf`, `glass-icons` |
| Display & Showcase | Lists & Data Display | `lists-data` | 7 | `task-list`, `stacked-bars`, `budget-donut`, `timeline-track` |
| Display & Showcase | Content Blocks | `content-blocks` | 6 | `magic-bento`, `animated-collection`, `premium-paywall`, `pinfold` |

</div>

The 15 role-based categories are grouped into three families: **Controls & Actions** (40), **Navigation & Structure** (14) and **Display & Showcase** (41). Each component has a folder in [`components/`](components/README.md) with its code and a short guide, plus a page on the site with live controls. The full list, grouped by family and category, is in the [component index](components/README.md).

![Components](assets/readme/components.webp)

## Why these components

- **Right-to-left by default.** Layout, direction-aware icons and motion follow RTL. Nothing is flipped or mirrored afterwards.
- **Persian typography that holds up.** No positive letter-spacing, no faded color on connected letters, line heights that leave room for descenders. These are the details that quietly break Persian text.
- **One source file per component.** Helper functions are inlined, so the file you copy has everything it needs; about half of the components also ship a CSS file next to it.
- **Nothing loaded from other domains by default.** No web font, image or script request at runtime. The exceptions are `favicon-search`, which asks a public favicon provider for the address you type (pass `faviconSrc` to keep every request first-party), and `notion-mention-link`, which displays metadata images you pass in and only calls a network endpoint when you set one.

## Install

Farsify is distributed as a shadcn registry. Add the namespace to `components.json` once:

```json
{
  "registries": {
    "@farsify": "https://farsifyui.ir/r/{name}.json"
  }
}
```

Then pull any component by name:

```bash
npx shadcn@latest add @farsify/magnet
```

> **Requires shadcn CLI v4 (May 2026 or newer).** Older versions do not understand
> the `@components/` target placeholder and write the files into the wrong directory.

**Prefer files?** Open `components/<slug>/` and copy `<slug>.tsx` into `components/farsify/`, plus `<slug>.css` if the component has one.

### Requirements

- React 19, tested with Next.js 15. Other React setups work as well.
- Tailwind CSS v4 and the standard shadcn theme tokens: `background`, `foreground`, `muted`, `muted-foreground`, `accent`, `card`, `border`, `primary`, `destructive`, `ring`. Any project created with `npx shadcn init` already has them.
- Some components use `motion`, `lucide-react`, `three` or `@ncdai/react-wheel-picker`, and the inlined helper uses `clsx` and `tailwind-merge`; the shadcn CLI installs the declared dependencies for you, so there is nothing to add by hand. Each component README lists its own set.
- Components that need CSS bring their own prefixed variables. None of them refer to the Farsify site.

> **Demo images:** a few components (galleries, photo cards) need pictures. The site uses its own photos; this repository ships none. Each affected component's README lists the default paths, so you can point them at your own images or pass them in as props.

## Premade sites

Five complete Persian, RTL websites live under [`sites/`](sites/README.md): a personal
site and blog, a product engineer's site, a minimal portfolio, a single-page landing
page and a product designer's portfolio with three long case studies, built with
Next.js or Vite and React. Each folder is a standalone app with its own README, package
file and license; it is not a shadcn component and does not install through the
registry. The same archives are available from
[farsifyui.ir/market](https://farsifyui.ir/market).

Premade sites use **MIT with Attribution**, separate from the components' FCL v1.0.
You may use, modify and redistribute them, including in commercial or closed-source
projects, as long as the copyright notice and license travel with the source and every
website built from them keeps a visible credit to Farsify linking to
https://farsifyui.ir in its footer. The full terms are in each `sites/<slug>/LICENSE`.

## Repository layout

```
components/
  README.md            index, grouped by family and category
  <slug>/
    <slug>.tsx         component source (single file, no explanatory comments; lint directives may remain)
    <slug>.css         only when the component needs CSS
    meta.json          machine-readable metadata: category, props, dependencies, tips
    README.md          install command, usage example, props table
translations/en/       English copy used to generate the pages above
sites/
  README.md            index of the premade sites
  <slug>/              one standalone site source, MIT with Attribution
assets/readme/         images used by this file
```

The component code is generated from the site repository; the English copy in `translations/en/` is maintained here and is the source for the generated READMEs and `meta.json` files. What you see here is exactly what `shadcn add` gives you. Documentation is in English; the live site is in Persian. The components keep Persian labels as their defaults (the library is RTL-first), and the props tables show an English equivalent for reference — pass your own strings through props whenever you need another language.

The folders under `sites/` are generated from the same source repository as the live
sites; edit the source there, not in this generated copy.

## Contributing

New components, fixes and bug reports are all welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before you start, and use the [component request](https://github.com/mmdju/farsify/issues/new?template=component_request.yml) template to propose something new.

## License

[Farsify Components License (FCL) v1.0](LICENSE.md). Free for personal, educational and commercial use. You can build and sell products with the components, closed-source or not, without credit in the final product. When a copy of the source travels with a product, keep the copyright notice and a copy of the license with it. Selling or redistributing the components themselves — alone, as a kit, or through a marketplace — is not allowed. The Farsify name, logo and the documentation images in `assets/readme/` are not licensed for reuse in other projects.

The premade sites under [`sites/`](sites/README.md) use a different license: **MIT with Attribution**. Each `sites/<slug>/LICENSE` carries the full text. In short, you may use, modify and redistribute a site, including commercially, provided the copyright notice and license are included with the source and every website built from it keeps a visible credit to Farsify linking to https://farsifyui.ir in its footer. The credit must not be removed, hidden or made illegible.
