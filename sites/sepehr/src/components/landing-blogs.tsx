import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import type { Post } from "@/data/site";
import { useHydrated } from "@/lib/use-hydrated";

/** the compact blog list used on the home page */
export function LandingBlogs({
  items,
  titleAs: Title = "h2",
}: {
  items: readonly Post[];
  titleAs?: "h2" | "h3";
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  return (
    <div className="flex flex-col gap-8">
      {items.map((post, i) => (
        <motion.div
          key={post.slug}
          initial={hydrated && !reduce ? { opacity: 0, y: 14, filter: "blur(6px)" } : false}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to={`/blog/${post.slug}`}
            aria-label={`${post.title} — ${post.date}`}
            className="group block"
          >
            <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline md:gap-6">
              <Title className="text-primary text-base font-semibold leading-snug transition-colors group-hover:text-neutral-500 dark:group-hover:text-neutral-400">
                {post.title}
              </Title>
              <p className="text-secondary shrink-0 text-sm">{post.date}</p>
            </div>
            <p className="text-secondary max-w-xl pt-2 text-sm">{post.excerpt}</p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
