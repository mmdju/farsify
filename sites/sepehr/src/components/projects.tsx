import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { ui, type Project } from "@/data/site";
import { useHydrated } from "@/lib/use-hydrated";
import { Scales } from "./scales";

/* --------------------------------------------------------------------- card */
export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const to = `/projects/${project.slug}`;

  return (
    <motion.div
      initial={hydrated && !reduce ? { opacity: 0, y: 16, filter: "blur(6px)" } : false}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mb-4 rounded-2xl"
    >
      <Link
        to={to}
        aria-label={ui.a11y.projectLink(project.title)}
        className="block rounded-xl"
      >
        <div className="overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
          <img
            src={project.image}
            alt=""
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="aspect-[8/5] w-full rounded-xl object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <h3 className="mt-6 font-semibold text-neutral-900 dark:text-neutral-100">
          {project.title}
        </h3>
      </Link>
      <div className="pb-4">
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          {project.description}
        </p>
        <Scales stack={project.stack} />
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------- grid */
export function Projects({
  items,
  className,
}: {
  items: readonly Project[];
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 py-4 md:grid-cols-3", className)}>
      {items.map((project, i) => (
        <ProjectCard key={project.slug} project={project} index={i} />
      ))}
    </div>
  );
}
