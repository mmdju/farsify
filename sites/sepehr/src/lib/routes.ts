import { posts, projects } from "@/data/site";

/**
 * Every page that gets its own HTML file at build time. The list is derived
 * from the data, so a new project or post is picked up without a second edit.
 */
export const prerenderPaths = [
  "/",
  "/about",
  "/projects",
  ...projects.map((project) => `/projects/${project.slug}`),
  "/blog",
  ...posts.map((post) => `/blog/${post.slug}`),
  "/contact",
];
