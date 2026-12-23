import { projects, ui } from "@/data/site";
import { Heading } from "@/components/heading";
import { SectionHeading } from "@/components/section-heading";
import { Projects } from "@/components/projects";

export function ProjectsPage() {
  return (
    <>
      <Heading title={ui.projectsPage.title} subtitle={ui.projectsPage.subtitle} />
      <div className="section-inset my-10 border-y border-neutral-100 px-4 py-6 dark:border-neutral-800">
        <SectionHeading>{ui.projectsPage.heading}</SectionHeading>
        <Projects items={projects} />
      </div>
    </>
  );
}
