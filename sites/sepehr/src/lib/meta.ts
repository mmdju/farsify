import { aboutCopy, getPost, getProject, profile, siteUrl, ui } from "@/data/site";

export type PageMeta = {
  title: string;
  description: string;
  /** Absolute address of this page, for the canonical link and og:url. */
  url: string;
  /** `article` for a written piece, `website` for everything else. */
  type: "website" | "article";
};

/** `/about/` and `/about` are the same page; `/` stays `/`. */
export const normalisePath = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "/" : path}`;

/** Title, description and address of one route — the single source for the
 *  build and for in-app navigation. */
export function pageMeta(pathname: string): PageMeta {
  const path = normalisePath(pathname);
  const url = absoluteUrl(path);

  const project = path.startsWith("/projects/")
    ? getProject(path.slice("/projects/".length))
    : undefined;
  if (project) {
    return {
      title: `${project.title} — ${profile.name}`,
      description: project.description,
      url,
      type: "website",
    };
  }

  const post = path.startsWith("/blog/") ? getPost(path.slice("/blog/".length)) : undefined;
  if (post) {
    return {
      title: `${post.title} — ${profile.name}`,
      description: post.excerpt,
      url,
      type: "article",
    };
  }

  switch (path) {
    case "/about":
      return { title: ui.pageTitles.about, description: aboutCopy.subtitle, url, type: "website" };
    case "/projects":
      return {
        title: ui.pageTitles.projects,
        description: ui.projectsPage.subtitle,
        url,
        type: "website",
      };
    case "/blog":
      return { title: ui.pageTitles.blog, description: aboutCopy.blogSubtitle, url, type: "website" };
    case "/contact":
      return {
        title: ui.pageTitles.contact,
        description: aboutCopy.contactSubtitle,
        url,
        type: "website",
      };
    case "/":
      return { title: ui.pageTitles.home, description: profile.intro, url, type: "website" };
    default:
      return {
        title: `${ui.notFound.title} — ${profile.name}`,
        description: ui.notFound.body,
        url,
        type: "website",
      };
  }
}

const setContent = (selector: string, value: string) => {
  document.querySelector(selector)?.setAttribute("content", value);
};

/**
 * Keeps the head in step with the page the visitor is on. The build already
 * writes the right tags; this is for navigation after the first load.
 */
export function applyPageMeta(pathname: string) {
  if (typeof document === "undefined") return;
  const { title, description, url, type } = pageMeta(pathname);

  document.title = title;
  setContent('meta[name="description"]', description);
  setContent('meta[property="og:type"]', type);
  setContent('meta[property="og:title"]', title);
  setContent('meta[property="og:description"]', description);
  setContent('meta[property="og:url"]', url);
  setContent('meta[name="twitter:title"]', title);
  setContent('meta[name="twitter:description"]', description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
}
