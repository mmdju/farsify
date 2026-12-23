/*
 * Writes the built page's markup and metadata after `vite build`.
 *
 * The client build produces `dist/index.html` with an empty `#root`. This
 * script renders the page with the server entry, puts the markup inside that
 * root, refreshes the title and description from `SITE_META`, and writes
 * robots.txt and sitemap.xml — so the page reads correctly without JavaScript
 * and a shared link previews its real title and description.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const bundle = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const { render, SITE_META } = bundle;

const template = await readFile(path.join(dist, "index.html"), "utf8");

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const upsertMeta = (html, attr, key, value) => {
  const pattern = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`);
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`;
  if (pattern.test(html)) return html.replace(pattern, () => tag);
  return html.replace("</head>", () => `    ${tag}\n  </head>`);
};

const upsertLink = (html, rel, href) => {
  const pattern = new RegExp(`<link\\s+[^>]*rel="${rel}"[^>]*>`);
  const tag = `<link rel="${rel}" href="${escapeAttr(href)}" />`;
  if (pattern.test(html)) return html.replace(pattern, () => tag);
  return html.replace("</head>", () => `    ${tag}\n  </head>`);
};

const withHead = (html) => {
  const { title, description, url } = SITE_META;
  let out = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeAttr(title)}</title>`);
  out = upsertMeta(out, "name", "description", description);
  out = upsertMeta(out, "property", "og:title", title);
  out = upsertMeta(out, "property", "og:description", description);
  out = upsertMeta(out, "property", "og:url", url);
  out = upsertMeta(out, "name", "twitter:title", title);
  out = upsertMeta(out, "name", "twitter:description", description);
  out = upsertLink(out, "canonical", url);
  return out;
};

const withMarkup = (html, markup) => {
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("the client build has no empty <div id=\"root\"> to fill");
  }
  return html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
};

const html = withHead(withMarkup(template, render()));
await writeFile(path.join(dist, "index.html"), html, "utf8");

const siteUrl = SITE_META.url.replace(/\/+$/, "");
const today = new Date().toISOString().slice(0, 10);

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`,
  "utf8",
);

await writeFile(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  "utf8",
);

await rm(ssrDir, { recursive: true, force: true });

console.log("prerendered index.html + sitemap and robots");
