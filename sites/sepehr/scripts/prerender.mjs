/*
 * Writes one HTML file per route after `vite build`.
 *
 * The client build produces `dist/index.html` with an empty `#root`. This
 * script renders each page with the server entry, puts the markup inside that
 * root, and gives every file its own title, description, canonical link and
 * Open Graph tags — so a saved page reads correctly without JavaScript and a
 * shared link previews the page it points at.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const bundle = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const { render, prerenderPaths, pageMeta, siteUrl } = bundle;

const template = await readFile(path.join(dist, "index.html"), "utf8");

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const upsertMeta = (html, attr, key, value) => {
  const pattern = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`);
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
};

const upsertLink = (html, rel, href) => {
  const pattern = new RegExp(`<link\\s+[^>]*rel="${rel}"[^>]*>`);
  const tag = `<link rel="${rel}" href="${escapeAttr(href)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
};

const withHead = (html, { title, description, url, type = "website", robots }) => {
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`);
  out = upsertMeta(out, "name", "description", description);
  out = upsertMeta(out, "property", "og:type", type);
  out = upsertMeta(out, "property", "og:title", title);
  out = upsertMeta(out, "property", "og:description", description);
  out = upsertMeta(out, "property", "og:url", url);
  out = upsertMeta(out, "property", "og:image", `${siteUrl}/og.png`);
  out = upsertMeta(out, "name", "twitter:card", "summary_large_image");
  out = upsertMeta(out, "name", "twitter:title", title);
  out = upsertMeta(out, "name", "twitter:description", description);
  out = upsertMeta(out, "name", "twitter:image", `${siteUrl}/og.png`);
  out = upsertMeta(out, "name", "robots", robots ?? "index, follow");
  out = upsertLink(out, "canonical", url);
  return out;
};

const withMarkup = (html, markup) => {
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('the client build has no empty <div id="root"> to fill');
  }
  return html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
};

const writeRoute = async (routePath) => {
  const meta = pageMeta(routePath);
  let html = withMarkup(template, render(routePath));
  html = withHead(html, meta);

  const file =
    routePath === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, ...routePath.split("/").filter(Boolean), "index.html");

  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
  return { routePath, file };
};

const written = [];
for (const routePath of prerenderPaths) written.push(await writeRoute(routePath));

/* the host serves this for any address that is not a page */
const notFound = withMarkup(template, render("/404"));
await writeFile(
  path.join(dist, "404.html"),
  withHead(notFound, {
    title: `${pageMeta("/404").title}`,
    description: pageMeta("/404").description,
    url: `${siteUrl}/404`,
    robots: "noindex, follow",
  }),
  "utf8",
);

const today = new Date().toISOString().slice(0, 10);
const urls = written
  .map(({ routePath }) => `${siteUrl}${routePath === "/" ? "/" : `${routePath}/`}`)
  .map((loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join("\n");

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  "utf8",
);

await writeFile(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  "utf8",
);

await rm(ssrDir, { recursive: true, force: true });

console.log(`prerendered ${written.length} routes + 404, sitemap and robots`);
