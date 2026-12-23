import { Link, useParams } from "react-router-dom";
import { IconArrowRight } from "@tabler/icons-react";
import { getProject, ui } from "@/data/site";
import { Scales } from "@/components/scales";

export function ProjectPage() {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="px-4 py-10">
        <h1 className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
          {ui.errors.project}
        </h1>
        <Link to="/projects" className="mt-4 inline-block text-sm underline">
          {ui.actions.backToProjects}
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 pb-10">
      <Link
        to="/projects"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
      >
        <IconArrowRight className="size-4" aria-hidden /> {ui.actions.allProjects}
      </Link>

      <h1 className="text-primary text-2xl font-bold tracking-normal md:text-4xl">
        {project.title}
      </h1>
      <p className="text-secondary max-w-xl pt-3 text-sm md:text-base">{project.description}</p>

      <img
        src={project.image}
        alt={ui.a11y.projectImage(project.title)}
        width={1600}
        height={1000}
        decoding="async"
        className="mt-8 w-full rounded-2xl border border-neutral-100 object-cover dark:border-neutral-800"
      />

      <Scales stack={project.stack} className="mt-6 max-w-none flex-nowrap" />

      {project.body && (
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          {project.body}
        </p>
      )}
    </div>
  );
}
