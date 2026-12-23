import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowRight } from "@tabler/icons-react";
import { getPost, ui } from "@/data/site";
import { useHydrated } from "@/lib/use-hydrated";

export function SingleBlogPage() {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  if (!post) {
    return (
      <div className="px-4 py-10">
        <h1 className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
          {ui.errors.post}
        </h1>
        <Link to="/blog" className="mt-4 inline-block text-sm underline">
          {ui.actions.backToPosts}
        </Link>
      </div>
    );
  }

  return (
    <motion.article
      initial={hydrated && !reduce ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="px-4 pb-10"
    >
      <Link
        to="/blog"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
      >
        <IconArrowRight className="size-4" aria-hidden /> {ui.actions.allPosts}
      </Link>

      <h1 className="text-primary text-2xl font-bold tracking-normal md:text-4xl">{post.title}</h1>
      <div className="flex flex-wrap items-center gap-2 pt-3 text-sm text-neutral-500 dark:text-neutral-400">
        <span>{post.date}</span>
        <span aria-hidden>·</span>
        <span>{post.readingTime}</span>
      </div>

      <div className="mt-8 flex max-w-2xl flex-col gap-6">
        {post.sections.map((section, i) => (
          <div key={i}>
            {section.heading && (
              <h2 className="text-primary mb-2 text-lg font-bold tracking-normal">
                {section.heading}
              </h2>
            )}
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {section.body}
            </p>
            {section.code && (
              <pre
                dir="ltr"
                tabIndex={0}
                className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-left text-xs leading-relaxed text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200"
              >
                <code>{section.code}</code>
              </pre>
            )}
          </div>
        ))}
      </div>
    </motion.article>
  );
}
