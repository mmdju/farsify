# Contributing

Thanks for being here. This repository is the home of the Farsify component source; the website (live previews, controls, interactive docs) is maintained separately. Only what a user actually copies into their project lives here.

## What this repository is

- **Is:** each component's source file (plus its CSS when needed), metadata (`meta.json`) and a short component guide; and the four complete websites under `sites/`.
- **Is not:** the website, its shell, brand fonts, demo images or internal tooling. Components depend on none of those.

The folders under `sites/` are standalone premade websites, generated from the site repository and licensed under MIT with Attribution rather than FCL. They are not components and are not edited here by hand; see [`sites/README.md`](sites/README.md).

## Before you start

Use the issue templates for a new component idea or a bug report:

- [Component request](https://github.com/mmdju/farsify/issues/new?template=component_request.yml)
- [Bug report](https://github.com/mmdju/farsify/issues/new?template=bug_report.yml)

## Adding a component

Create a folder named after the component in Latin kebab-case; that name is the `slug` and the install ID:

```
components/<slug>/
  <slug>.tsx      component source (required)
  <slug>.css      only when the component needs CSS
  meta.json       machine-readable metadata (required)
  README.md       short guide (required)
```

**What you really author is the component file, its CSS and the English translation** — that is what survives acceptance. The per-component `README.md` and `meta.json`, the `components/README.md` index and the counts in the root README are **regenerated** from the site's source when a PR is accepted. They must still exist and stay consistent so `node scripts/check.mjs` passes, but do not worry about their phrasing or formatting.

Write `meta.json` in exactly this shape:

```json
{
  "slug": "magnet",
  "name": "Magnet",
  "description": "One sentence about what the component does and how it feels.",
  "category": "buttons-triggers",
  "dependencies": ["motion"],
  "interactionType": "Click / Keyboard",
  "interactionNotes": "Exactly what happens, in short sentences.",
  "props": [
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "\"md\"",
      "description": "Component size."
    }
  ],
  "tips": ["A note that prevents a common mistake."],
  "version": 1
}
```

Pick one category ID from these 15, grouped into three families:

- **Controls & Actions:** `fields-pickers`, `sliders-dials`, `toggles-selectors`, `buttons-triggers`, `confirm-destructive`, `status-notifications`
- **Navigation & Structure:** `menus-navbars`, `sidebars-trees`, `tabs-flows`
- **Display & Showcase:** `cards-surfaces`, `carousels-decks`, `galleries-walls`, `objects-3d`, `lists-data`, `content-blocks`

The component index and each component README show the matching English label for the ID. All documentation is in English. Usage examples keep Persian sample text and Persian comments because the components target Persian interfaces; the prose around them is English.

English copy lives in `translations/en/<slug>.json` and is what generates each component page and `meta.json`. When you add or change a component, add the matching translation file with `description`, `interactionType`, `interactionNotes`, one entry per prop in `props`, the same number of `tips` in the same order, and — when the registry default is Persian — an English `defaults` entry for that prop. The check script fails when a translation is missing, misaligned with `meta.json`, or contains non-English text.

## Credit on the site

Every component page has a short bar under the preview: a round profile photo, a name, one line under it and up to four social links. Adding yours is optional.

If you want it, say so in the pull request and include:

- **Name** — exactly as it should appear.
- **One line under the name** — a few words about you, for example `UI designer`, `Frontend developer` or `Open source, editable`. Write anything you want. Keep it short: the bar is one line, so long text is cut.
- **Up to four social links** — any network you use: GitHub, X, Telegram, LinkedIn, Dribbble, Behance or your own site. Send the full links; if the network has no icon on the site yet, we add one.
- **A profile photo** — a square image, at least 256×256 pixels, PNG or JPG, attached to the pull request. It is shown as a circle on the site. Do not commit it: this repository ships code only.

If you leave the line under the name empty, the bar keeps the site's own line. A long name or line may be shortened, and a social may be dropped when the row no longer fits. If the profile photo uses artwork you did not make, say where it came from. Credit appears when the component is accepted and published on the site, not while the pull request is open.

## Component contract

These are not negotiable; the shipped code must respect them:

1. **RTL with logical properties.** Use `ms-`, `me-`, `start-`, `end-`, `text-start` instead of `ml-`, `mr-`, `left-`, `right-`, `text-left`. Directional icons (next/previous arrows) are mirrored; natural physics (slider drag, rotation) are not.
2. **Persian typography.**
   - No positive `tracking` on Persian text.
   - No alpha color on connected Persian text (`text-foreground/60`); use a solid token (`text-muted-foreground`) or `opacity` on the whole element.
   - `leading` never below `1.4`.
   - Display numbers go through `formatFa` / `toFaDigits`.
3. **shadcn tokens only.** No dependency on our website palette: `background`, `foreground`, `muted`, `muted-foreground`, `accent`, `card`, `border`, `primary`, `ring`. Raw hex in Tailwind classes (`bg-[#123456]`) is not allowed; component-specific variables use a prefix.
4. **No external requests by default.** No font, image, script or API is loaded from another domain at runtime. Two documented exceptions: `favicon-search` asks a public favicon provider for the address the user types (`faviconSrc` keeps it first-party), and `notion-mention-link` displays metadata images supplied through props and only calls a network endpoint when one is configured.
5. **No demo images in the repository.** If a component needs images, accept them through props or a relative path; the exporter lists those paths under a "Demo images" heading in the component README.
6. **Self-contained.** The shipped file must not import `@/lib/utils` or any internal file; helper functions (`cn`, `formatFa`, `toFaDigits`, `groupNumber`) are inlined. `"use client"`, when needed, must be the first statement.
7. **Accessibility.** Correct roles and `aria-label`s, keyboard support, a visible focus state and respect for `prefers-reduced-motion`.
8. **Minimal dependencies.** New packages only after discussion. Allowed: `motion`, `lucide-react`, `clsx`, `tailwind-merge`, `@ncdai/react-wheel-picker`, and `three` only where it is genuinely needed (the site loads those components dynamically, so the page itself stays light).
9. **No explanatory comments.** Shipped files are published without notes; compiler and linter directives (`eslint-disable`, `@ts-expect-error`) may remain. Put design notes in `meta.json` or the README.

## Try it locally

The repository holds source only. To see a component render, drop it into any React 19 + Tailwind v4 app:

```bash
npx create-next-app@latest try-farsify --yes
cd try-farsify
npx shadcn@latest init
npm i motion lucide-react
```

(Install only the packages your component's `meta.json` lists — commonly `motion` and/or `lucide-react`.)

Copy `<slug>.tsx` — and `<slug>.css`, if present — anywhere in the project, import it on a page, and set `<html dir="rtl" class="dark">`: RTL is the natural reading direction for the Persian labels, and the `dark` class shows the dark theme. Run `npm run dev` and use the browser device toolbar at `390px` for the mobile check. The console should stay clean.

## Component README

At minimum: a one-line introduction, the install command (`npx shadcn@latest add @farsify/<slug>`), a usage example, a props table and — when images are needed — the demo asset paths.

## Before opening a PR

```bash
node scripts/check.mjs
```

The script validates folder structure, `meta.json` completeness, unique slugs,
component counts in both READMEs, the component index, the absence of site-only tokens
and raw hex in component code, the Persian typography traps (positive tracking and alpha
text colors), the dependency allowlist, explanatory comments in shipped files, and that
every component has an English translation that matches it (including English defaults for
Persian prop defaults).

CI runs one more step this script cannot do without a dependency: it parses every
`components/*/*.tsx` with esbuild, so a file with invalid TSX syntax fails before review.
Physical-direction classes are printed as warnings, not failures; use logical
properties (`ms-`, `start-`, `text-start`) wherever the direction is not deliberate physics.

Then follow the checklist in the pull request template — themes, mobile width, console, keyboard and `prefers-reduced-motion` — and mention anything you could not test by hand in the PR notes.

## Review flow

Your PR is reviewed as a proposal. If accepted, the code is added to the project's main source (the site repository) and this repository is regenerated from it. That is why final formatting may differ slightly: it guarantees that what users get with `shadcn add` is always exactly what they saw on the site.

By opening a pull request you agree that your contribution is licensed under the [Farsify Components License (FCL) v1.0](LICENSE.md), the same license as the rest of this repository.

## Maintainer notes

The repository's social preview image lives at `assets/readme/social-preview.png`; upload it once in **Settings → Social preview** on GitHub. It is not referenced by any document.
