/*
 * Repository validation — no dependencies.
 *
 *   node scripts/check.mjs
 *
 * Checks:
 *   • component folder structure (tsx, optional CSS, meta.json, README)
 *   • meta.json completeness, field types and unique slugs
 *   • one English translation per component
 *   • component counts in the READMEs and the component index
 *   • no site-only tokens or raw hex classes in component code
 *   • no explanatory comments in shipped code (lint directives allowed)
 *   • allowed dependencies only
 *   • Persian typography traps: positive tracking and alpha text colors
 *   • documentation is English-only (code fences/spans excluded)
 *   • referenced image files exist
 *
 * CI also parses every TSX with esbuild; this script never installs anything.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMPONENTS = path.join(ROOT, "components");
const TRANSLATIONS = path.join(ROOT, "translations", "en");
const FAMILIES = [
  {
    id: "controls",
    label: "Controls & Actions",
    categories: [
      ["fields-pickers", "Fields & Pickers"],
      ["sliders-dials", "Sliders & Dials"],
      ["toggles-selectors", "Toggles & Selectors"],
      ["buttons-triggers", "Buttons & Triggers"],
      ["confirm-destructive", "Confirm & Destructive"],
      ["status-notifications", "Status & Notifications"],
    ],
  },
  {
    id: "navigation",
    label: "Navigation & Structure",
    categories: [
      ["menus-navbars", "Menus & Navbars"],
      ["sidebars-trees", "Sidebars & Trees"],
      ["tabs-flows", "Tabs & Flows"],
    ],
  },
  {
    id: "display",
    label: "Display & Showcase",
    categories: [
      ["cards-surfaces", "Cards & Surfaces"],
      ["carousels-decks", "Carousels & Decks"],
      ["galleries-walls", "Galleries & Walls"],
      ["objects-3d", "3D Objects & Glass"],
      ["lists-data", "Lists & Data Display"],
      ["content-blocks", "Content Blocks"],
    ],
  },
];
const CATEGORIES = FAMILIES.flatMap((family) =>
  family.categories.map(([id]) => id),
);
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ALLOWED_DEPENDENCIES = new Set([
  "motion",
  "lucide-react",
  "clsx",
  "tailwind-merge",
  "three",
  "@ncdai/react-wheel-picker",
]);
const SITE_TOKENS = [
  "text-fg-",
  "bg-fg-",
  "border-fg-",
  "bg-surface",
  "surface-hover",
  "preview-border",
  "bg-preview",
  "bg-page",
  "--brand",
  "--hairline",
  "--fg-",
];
const PERSIAN = /[\u0600-\u06FF]/;

/* Typography traps. `tracking-wide` and alpha text colors break Persian text. */
const POSITIVE_TRACKING_CLASSES = /\btracking-(wide|wider|widest)\b/;
const ARBITRARY_TRACKING_CLASS = /tracking-\[([^\]]+)\]/g;
const ALPHA_TEXT_CLASS =
  /\btext-(?!(?:xs|sm|base|lg|xl|[2-9]xl)\b)[a-z0-9[\]#-]+\/\d{1,3}\b/;
const PHYSICAL =
  /(?<![-\w])(?:ml|mr|pl|pr|left|right|text-left|text-right|rounded-[lr]|border-[lr])-[a-z0-9[\]-]+/;
const CENTERING_IDIOM = /left-1\/2/;

/*
 * Two known CSS lines predate this check and sit in the site's RTL baseline.
 * They are allowed by exact snippet; anything new fails.
 */
const CSS_ALPHA_ALLOW = new Set([
  "glide-select|color: color-mix(in srgb, var(--gs-text) 55%, transparent);",
  "refine-frame|color: color-mix(in srgb, var(--rf-ink) 80%, transparent);",
]);

const problems = [];
const warnings = [];
const fail = (message) => problems.push(message);
const read = (file) => readFileSync(file, "utf8");

/** True when the arbitrary tracking value is positive; tight/negative is fine. */
const isPositiveTracking = (value) => {
  const numeric = Number.parseFloat(value.replace(/[a-z%]+$/i, ""));
  return Number.isFinite(numeric) && numeric > 0;
};

/** Lines that belong to a comment (`//`, `/* *\/`, `{/* *\/}`), across lines. */
function commentLines(lines) {
  const inside = new Array(lines.length).fill(false);
  let open = false;
  lines.forEach((line, index) => {
    const trimmed = line.trimStart();
    if (open) {
      inside[index] = true;
      if (line.includes("*/")) open = false;
      return;
    }
    if (trimmed.startsWith("//")) {
      inside[index] = true;
      return;
    }
    const startsBlock = trimmed.startsWith("/*") || trimmed.startsWith("{/*");
    if (!startsBlock) return;
    inside[index] = true;
    const opened = trimmed.lastIndexOf("/*");
    const closed = trimmed.indexOf("*/", opened + 2);
    if (closed === -1) open = true;
  });
  return inside;
}

/*
 * The shipped files are comment-free; only compiler/linter directives may
 * survive. A tiny scanner is enough here: it skips strings and template
 * literals, then reports `//` and block comments with their line number.
 */
const KEPT_COMMENT =
  /@ts-(?:ignore|nocheck|expect-error|check|narrow)|@jsx\w*|@__PURE__|@__NO_SIDE_EFFECTS__|@vite-ignore|@webpack|eslint-|prettier-|biome-ignore|c8 ignore|istanbul ignore/;

function findComments(text) {
  const found = [];
  let line = 1;
  let quote = null;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === "\n") {
      line += 1;
      continue;
    }
    if (quote) {
      if (char === "\\") index += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "`") {
      quote = char;
      continue;
    }
    if (char === "'") {
      /* In JSX text an apostrophe ("don't") is not a string opener. */
      const before = text[index - 1] ?? "";
      if (!/[A-Za-z0-9)\]]/.test(before)) quote = char;
      continue;
    }
    if (
      char === "/" &&
      text[index + 1] === "/" &&
      text[index - 1] !== "\\" &&
      text[index - 1] !== ":"
    ) {
      const end = text.indexOf("\n", index);
      const stop = end === -1 ? text.length : end;
      found.push({ line, text: text.slice(index, stop) });
      index = stop;
      continue;
    }
    if (char === "/" && text[index + 1] === "*" && text[index - 1] !== "\\") {
      const end = text.indexOf("*/", index + 2);
      const stop = end === -1 ? text.length : end + 2;
      const text_ = text.slice(index, stop);
      found.push({ line, text: text_ });
      line += (text_.match(/\n/g) || []).length;
      index = stop;
    }
  }
  return found;
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** Documentation must read in English; code examples may contain Persian UI copy. */
function englishOnly(file, text) {
  const withoutCode = text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "");
  if (PERSIAN.test(withoutCode)) fail(`${file}: documentation is not English-only.`);
}

if (!existsSync(COMPONENTS)) fail("components/ is missing.");
const dirs = existsSync(COMPONENTS)
  ? readdirSync(COMPONENTS).filter((name) =>
      statSync(path.join(COMPONENTS, name)).isDirectory(),
    )
  : [];

const seen = new Set();
const byCategory = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));

for (const slug of dirs) {
  const dir = path.join(COMPONENTS, slug);
  const metaFile = path.join(dir, "meta.json");
  const tsxFile = path.join(dir, `${slug}.tsx`);
  const readmeFile = path.join(dir, "README.md");
  const translationFile = path.join(TRANSLATIONS, `${slug}.json`);

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail(`${slug}: folder name must be Latin kebab-case.`);
  }
  if (!existsSync(tsxFile)) fail(`${slug}: ${slug}.tsx is missing.`);
  if (!existsSync(readmeFile)) fail(`${slug}: README.md is missing.`);
  if (!existsSync(translationFile)) fail(`${slug}: translations/en/${slug}.json is missing.`);
  if (!existsSync(metaFile)) {
    fail(`${slug}: meta.json is missing.`);
    continue;
  }

  let meta;
  try {
    meta = JSON.parse(read(metaFile));
  } catch {
    fail(`${slug}: meta.json is not valid JSON.`);
    continue;
  }

  if (meta.slug !== slug) fail(`${slug}: "slug" does not match the folder name.`);
  if (seen.has(meta.slug)) fail(`${slug}: duplicate slug.`);
  seen.add(meta.slug);

  for (const key of ["name", "description", "interactionType", "interactionNotes"]) {
    if (typeof meta[key] !== "string" || meta[key].trim() === "") {
      fail(`${slug}: "${key}" is empty or invalid.`);
    }
  }
  if (PERSIAN.test(`${meta.name}\n${meta.description}\n${meta.interactionNotes}`)) {
    fail(`${slug}: meta.json documentation is not English-only.`);
  }
  /*
   * Defaults, types and options are published too. A Persian default that
   * slipped through here would appear verbatim in the props table.
   */
  if (PERSIAN.test(JSON.stringify(meta))) {
    fail(`${slug}: meta.json contains non-English text (default, type or option).`);
  }
  if (!CATEGORIES.includes(meta.category)) {
    fail(`${slug}: category "${meta.category}" is invalid.`);
  } else {
    byCategory[meta.category] += 1;
  }
  if (!Array.isArray(meta.dependencies)) {
    fail(`${slug}: dependencies must be an array.`);
  } else {
    for (const dependency of meta.dependencies) {
      if (!ALLOWED_DEPENDENCIES.has(dependency)) {
        fail(`${slug}: dependency "${dependency}" is not on the allowed list.`);
      }
    }
  }
  if (!Array.isArray(meta.props)) {
    fail(`${slug}: props must be an array.`);
  } else {
    for (const prop of meta.props) {
      if (!prop.name || !prop.type || !prop.description) {
        fail(`${slug}: incomplete prop (name/type/description).`);
      }
      if (!/^[A-Za-z][\w-]*$/.test(prop.name)) {
        fail(`${slug}: "${prop.name}" is not a real prop name.`);
      }
      if (PERSIAN.test(prop.description)) {
        fail(`${slug}: prop "${prop.name}" description is not English.`);
      }
      if (prop.defaultValue !== undefined) {
        const value = String(prop.defaultValue).trim();
        if (value === "" || value === "undefined" || value === "—" || value === "-") {
          fail(`${slug}: prop "${prop.name}" has a placeholder default ("${value}").`);
        }
      }
    }
  }

  /* A missing or malformed translation must fail cleanly, not crash the run. */
  let translation = null;
  if (existsSync(translationFile)) {
    try {
      translation = JSON.parse(read(translationFile));
    } catch {
      fail(`${slug}: translations/en/${slug}.json is not valid JSON.`);
    }
  }
  if (translation) {
    for (const key of ["description", "interactionType", "interactionNotes"]) {
      if (typeof translation[key] !== "string" || translation[key].trim() === "") {
        fail(`${slug}: translation "${key}" is empty.`);
      }
    }
    const translatedProps = Object.keys(translation.props ?? {}).sort();
    const metaProps = (meta.props ?? []).map((prop) => prop.name).sort();
    if (JSON.stringify(translatedProps) !== JSON.stringify(metaProps)) {
      fail(`${slug}: translation props do not match meta.json props.`);
    }
    const metaTips = (meta.tips ?? []).length;
    const translatedTips = (translation.tips ?? []).length;
    if (metaTips !== translatedTips) {
      fail(`${slug}: translation has ${translatedTips} tips, meta.json has ${metaTips}.`);
    }
    /*
     * meta.json is generated from the translation; editing one without the
     * other silently forks the English copy. Fail on any drift.
     */
    for (const key of ["description", "interactionType", "interactionNotes"]) {
      if (translation[key] !== meta[key]) {
        fail(`${slug}: translation "${key}" does not match meta.json.`);
      }
    }
    for (const prop of meta.props ?? []) {
      if (translation.props?.[prop.name] !== prop.description) {
        fail(`${slug}: translation for prop "${prop.name}" does not match meta.json.`);
      }
    }
    if (JSON.stringify(translation.tips ?? []) !== JSON.stringify(meta.tips ?? [])) {
      fail(`${slug}: translation tips do not match meta.json.`);
    }
    for (const [name, value] of Object.entries(translation.defaults ?? {})) {
      if (!metaProps.includes(name)) {
        fail(`${slug}: defaults.${name} does not match a prop.`);
        continue;
      }
      if (typeof value !== "string" || value.trim() === "") {
        fail(`${slug}: defaults.${name} is empty.`);
        continue;
      }
      const prop = (meta.props ?? []).find((item) => item.name === name);
      if (prop?.defaultValue === undefined) {
        fail(`${slug}: defaults.${name} has no effect (meta has no default).`);
        continue;
      }
      const normalized = value.trim().replace(/^(["'])([\s\S]*)\1$/, "$2").trim();
      if (normalized !== prop.defaultValue) {
        fail(`${slug}: defaults.${name} does not match meta.json (${prop.defaultValue}).`);
      }
    }
    if (PERSIAN.test(JSON.stringify(translation))) {
      fail(`${slug}: translation contains non-English text.`);
    }
  }

  const cssFile = path.join(dir, `${slug}.css`);
  if (Boolean(meta.hasCss) !== existsSync(cssFile)) {
    fail(`${slug}: hasCss does not match the presence of a CSS file.`);
  }

  const code = read(tsxFile);
  if (code.trim() === "") fail(`${slug}: component file is empty.`);
  for (const comment of findComments(code)) {
    if (!KEPT_COMMENT.test(comment.text)) {
      fail(`${slug}:${comment.line}: explanatory comment in shipped code.`);
    }
  }

  /* Every package the file imports must be declared, and nothing else. */
  const importedPackages = new Set();
  for (const match of code.matchAll(/from\s+["']([^"']+)["']/g)) {
    const specifier = match[1];
    if (specifier.startsWith(".") || specifier.startsWith("@/")) continue;
    const name = specifier.startsWith("@")
      ? specifier.split("/").slice(0, 2).join("/")
      : specifier.split("/")[0];
    if (name === "react" || name === "react-dom") continue;
    importedPackages.add(name);
  }
  for (const dependency of importedPackages) {
    if (!(meta.dependencies ?? []).includes(dependency)) {
      fail(`${slug}: imports "${dependency}" but does not declare it.`);
    }
  }
  for (const dependency of meta.dependencies ?? []) {
    if (!importedPackages.has(dependency)) {
      fail(`${slug}: declares "${dependency}" but never imports it.`);
    }
  }
  for (const token of SITE_TOKENS) {
    if (code.includes(token)) fail(`${slug}: site-only token in code ("${token}").`);
  }
  if (/\[#[0-9a-fA-F]{3,8}\]/.test(code)) fail(`${slug}: raw hex inside Tailwind classes.`);

  /* Typography traps in the TSX. */
  {
    const lines = code.split(/\r?\n/);
    const inComment = commentLines(lines);
    lines.forEach((line, index) => {
      if (inComment[index]) return;
      const arbitrary = [...line.matchAll(ARBITRARY_TRACKING_CLASS)];
      if (
        POSITIVE_TRACKING_CLASSES.test(line) ||
        arbitrary.some((match) => isPositiveTracking(match[1]))
      ) {
        fail(`${slug}:${index + 1}: positive tracking on Persian text.`);
      }
      if (ALPHA_TEXT_CLASS.test(line)) {
        fail(`${slug}:${index + 1}: alpha text color on Persian text.`);
      }
      if (!CENTERING_IDIOM.test(line) && PHYSICAL.test(line)) {
        warnings.push(`${slug}:${index + 1}: physical direction class`);
      }
    });
  }

  /* Typography traps in the CSS. */
  if (existsSync(cssFile)) {
    const lines = read(cssFile).split(/\r?\n/);
    const inComment = commentLines(lines);
    lines.forEach((line, index) => {
      if (inComment[index]) return;
      const spacing = line.match(/\bletter-spacing\s*:\s*([^;]+)/);
      if (
        spacing &&
        isPositiveTracking(spacing[1].trim()) &&
        !spacing[1].includes("var(")
      ) {
        fail(`${slug}:${index + 1}: positive letter-spacing in CSS.`);
      }
      const alpha = /(^|[;{\s])color\s*:\s*[^;]*color-mix\([^;]*transparent/.test(line);
      if (alpha && !CSS_ALPHA_ALLOW.has(`${slug}|${line.trim()}`)) {
        fail(`${slug}:${index + 1}: alpha color on text in CSS.`);
      }
    });
  }

  if (existsSync(readmeFile)) {
    const readme = read(readmeFile);
    if (!readme.includes(`@farsify/${slug}`)) {
      fail(`${slug}: README has no install command.`);
    }
    if (!readme.includes("## Props")) fail(`${slug}: README has no props table.`);
    englishOnly(`${slug}/README.md`, readme);
  }
}

/* Component counts in the root README */
const total = dirs.length;
const readme = read(path.join(ROOT, "README.md"));
const countMatch = readme.match(/\*\*([0-9]+) components\*\*/);
if (!countMatch) {
  fail("README.md: component count pattern not found.");
} else if (Number(countMatch[1]) !== total) {
  fail(`README.md: says ${countMatch[1]} components, found ${total}.`);
}

/* The README badge carries the same number and drifts just as easily. */
const badgeMatch = readme.match(/badge\/components-([0-9]+)-/);
if (badgeMatch && Number(badgeMatch[1]) !== total) {
  fail(`README.md: the components badge says ${badgeMatch[1]}, found ${total}.`);
}
for (const family of FAMILIES) {
  for (const [category, label] of family.categories) {
    const match = readme.match(
      new RegExp(
        `^\\|\\s*${escapeRegex(family.label)}\\s*\\|\\s*${escapeRegex(label)}\\s*\\|\\s*\`${category}\`\\s*\\|\\s*([0-9]+)\\s*\\|`,
        "m",
      ),
    );
    if (!match) {
      fail(`README.md: missing the "${category}" category row under "${family.label}".`);
      continue;
    }
    if (Number(match[1]) !== byCategory[category]) {
      fail(`README.md: category "${category}" says ${match[1]}, found ${byCategory[category]}.`);
    }
  }
}

/* The component index must list every folder and the same counts. */
const indexFile = path.join(COMPONENTS, "README.md");
if (!existsSync(indexFile)) {
  fail("components/README.md is missing.");
} else {
  const index = read(indexFile);
  const listed = [...index.matchAll(/\]\(([a-z0-9-]+)\/\)/g)].map((match) => match[1]);
  const uniqueListed = new Set(listed);
  if (listed.length !== uniqueListed.size) {
    fail("components/README.md: duplicate entries.");
  }
  const missing = dirs.filter((slug) => !uniqueListed.has(slug));
  const unknown = [...uniqueListed].filter((slug) => !dirs.includes(slug));
  if (missing.length) fail(`components/README.md: missing ${missing.join(", ")}.`);
  if (unknown.length) fail(`components/README.md: unknown ${unknown.join(", ")}.`);

  /* The index groups categories under the three families. */
  const familySections = index.split(/^## /m).slice(1);
  if (familySections.length !== FAMILIES.length) {
    fail(
      `components/README.md: has ${familySections.length} family sections, expected ${FAMILIES.length}.`,
    );
  }
  const matchedSections = new Set();
  for (const family of FAMILIES) {
    const section = familySections.find((part) =>
      part.startsWith(`${family.label} (`),
    );
    if (!section) {
      fail(`components/README.md: missing the "${family.label}" family section.`);
      continue;
    }
    matchedSections.add(section);
    const familyTotal = family.categories.reduce(
      (sum, [id]) => sum + byCategory[id],
      0,
    );
    const familyHeading = section
      .split("\n")[0]
      .trim()
      .match(new RegExp(`^${escapeRegex(family.label)} \\((\\d+)\\)$`));
    if (!familyHeading) {
      fail(`components/README.md: malformed "${family.label}" family heading.`);
    } else if (Number(familyHeading[1]) !== familyTotal) {
      fail(
        `components/README.md: "${family.label}" says ${familyHeading[1]}, found ${familyTotal}.`,
      );
    }

    const categorySections = section.split(/^### /m).slice(1);
    if (categorySections.length !== family.categories.length) {
      fail(
        `components/README.md: "${family.label}" has ${categorySections.length} category sections, expected ${family.categories.length}.`,
      );
    }
    for (const [id, label] of family.categories) {
      const part = categorySections.find((item) => item.startsWith(`${label} (`));
      if (!part) {
        fail(`components/README.md: missing the "${label}" category section.`);
        continue;
      }
      const heading = part.split("\n")[0].trim();
      const match = heading.match(
        new RegExp(`^${escapeRegex(label)} \\((\\d+)\\)$`),
      );
      if (!match) {
        fail(`components/README.md: malformed "${label}" category heading.`);
      } else if (Number(match[1]) !== byCategory[id]) {
        fail(`components/README.md: "${label}" says ${match[1]}, found ${byCategory[id]}.`);
      }

      /* Every category stays alphabetical, so a component is easy to find. */
      const ids = [
        ...part.matchAll(/^\| \[[^\]]+\]\(([a-z0-9-]+)\/\) \| `[a-z0-9-]+` \|$/gm),
      ].map((row) => row[1]);
      if (ids.length === 0) {
        fail(`components/README.md: section "${label}" has no component rows.`);
        continue;
      }
      const links = [...part.matchAll(/\]\(([a-z0-9-]+)\/\)/g)].map((row) => row[1]);
      if (links.length !== ids.length) {
        fail(`components/README.md: section "${label}" has a malformed component row.`);
      }
      const sorted = [...ids].sort((a, b) => a.localeCompare(b, "en"));
      if (JSON.stringify(ids) !== JSON.stringify(sorted)) {
        fail(`components/README.md: section "${label}" is not alphabetical.`);
      }
    }
  }
  for (const section of familySections) {
    if (!matchedSections.has(section)) {
      fail(
        `components/README.md: unexpected family section "${section.split("\n")[0].trim()}".`,
      );
    }
  }

  const totalClaim = index.match(/\*\*([0-9]+) components\*\*/);
  if (!totalClaim) {
    fail("components/README.md: component count pattern not found.");
  } else if (Number(totalClaim[1]) !== total) {
    fail(`components/README.md: says ${totalClaim[1]} components, found ${total}.`);
  }
}

englishOnly("README.md", readme);
englishOnly("CONTRIBUTING.md", read(path.join(ROOT, "CONTRIBUTING.md")));
englishOnly("components/README.md", read(indexFile));

/* Image references in the root README */
for (const match of readme.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
  const src = match[1];
  if (src.startsWith("https://img.shields.io/")) continue;
  if (src.startsWith("http")) fail(`README.md: external image ("${src}").`);
  else if (!existsSync(path.join(ROOT, src))) fail(`README.md: image "${src}" is missing.`);
}

/* Legal and contribution files */
for (const file of ["LICENSE.md", "CONTRIBUTING.md"]) {
  if (!existsSync(path.join(ROOT, file))) fail(`${file} is missing.`);
}

/* Premade sites */
const SITES = path.join(ROOT, "sites");
let siteDirs = [];
if (!existsSync(SITES)) {
  fail("sites/ is missing.");
} else {
  siteDirs = readdirSync(SITES, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  if (siteDirs.length === 0) fail("sites/ has no site folders.");
  const BANNED_PATHS = new Set([
    "node_modules",
    ".next",
    "out",
    "dist",
    "dist-ssr",
    ".wrangler",
    ".git",
    "screenshots",
  ]);
  for (const slug of siteDirs) {
    const dir = path.join(SITES, slug);
    for (const file of ["LICENSE", "README.md", "package.json"]) {
      if (!existsSync(path.join(dir, file))) {
        fail(`sites/${slug}: ${file} is missing.`);
      }
    }
    const licenseFile = path.join(dir, "LICENSE");
    if (existsSync(licenseFile)) {
      const license = read(licenseFile);
      if (
        !license.includes("MIT License with Attribution") ||
        !license.includes("https://farsifyui.ir")
      ) {
        fail(`sites/${slug}: LICENSE is not the MIT + Attribution text.`);
      }
    }
    const pkgFile = path.join(dir, "package.json");
    if (existsSync(pkgFile)) {
      try {
        const pkg = JSON.parse(read(pkgFile));
        if (pkg.license !== "SEE LICENSE IN LICENSE") {
          fail(`sites/${slug}: package.json license must be "SEE LICENSE IN LICENSE".`);
        }
      } catch {
        fail(`sites/${slug}: package.json is not valid JSON.`);
      }
    }
    const siteFilesList = walk(dir);
    for (const file of siteFilesList) {
      const rel = path.relative(dir, file).split(path.sep);
      const badFolder = rel.find((part) => BANNED_PATHS.has(part));
      if (badFolder) {
        fail(`sites/${slug}: generated or private folder "${badFolder}" is committed.`);
      }
      const base = path.basename(file);
      if (base === "tsconfig.tsbuildinfo" || base.startsWith(".env")) {
        fail(`sites/${slug}: generated or private file "${base}" is committed.`);
      }
    }
    const sourceFiles = siteFilesList.filter((file) =>
      /\.(tsx?|jsx?|html)$/.test(file),
    );
    const hasCredit = sourceFiles.some((file) =>
      read(file).includes("https://farsifyui.ir"),
    );
    if (!hasCredit) {
      fail(`sites/${slug}: no footer credit link to https://farsifyui.ir.`);
    }
  }
  const sitesIndex = path.join(SITES, "README.md");
  if (!existsSync(sitesIndex)) {
    fail("sites/README.md is missing.");
  } else {
    const index = read(sitesIndex);
    const listed = new Set(
      [...index.matchAll(/\]\(([a-z0-9-]+)\/\)/g)].map((match) => match[1]),
    );
    const missing = siteDirs.filter((slug) => !listed.has(slug));
    const unknown = [...listed].filter((slug) => !siteDirs.includes(slug));
    if (missing.length) fail(`sites/README.md: missing ${missing.join(", ")}.`);
    if (unknown.length) fail(`sites/README.md: unknown ${unknown.join(", ")}.`);
    englishOnly("sites/README.md", index);
  }
}

/* Template files must be English too */
for (const file of walk(path.join(ROOT, ".github"))) {
  if (!/\.(md|yml|yaml)$/.test(file)) continue;
  englishOnly(path.relative(ROOT, file), read(file));
}

const files = existsSync(COMPONENTS) ? walk(COMPONENTS).length : 0;

/* Physical direction is a warning: drag physics and centering use it on purpose. */
if (warnings.length) {
  console.log(
    `\u26a0 ${warnings.length} physical-direction warning(s), not gating:`,
  );
  for (const warning of warnings.slice(0, 10)) console.log(`  - ${warning}`);
  if (warnings.length > 10) console.log(`  ... ${warnings.length - 10} more`);
}

if (problems.length) {
  console.error(`\u2717 ${problems.length} problem(s) found:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(
  `\u2713 All good — ${total} components in ${CATEGORIES.length} categories, ${siteDirs.length} sites, ${files} component files.`,
);
