import { aboutCopy, ui } from "@/data/site";
import { Heading } from "@/components/heading";
import { SectionHeading } from "@/components/section-heading";
import { Collage } from "@/components/collage";
import { Timeline } from "@/components/timeline";

export function AboutPage() {
  return (
    <>
      <Heading title={aboutCopy.title} subtitle={aboutCopy.subtitle} />

      <div className="section-inset mt-10 border-y border-neutral-100 px-4 py-6 dark:border-neutral-800">
        <SectionHeading>{ui.about.collageHeading}</SectionHeading>
        <Collage />
      </div>

      <div className="section-inset border-b border-neutral-100 px-4 py-6 dark:border-neutral-800">
        <SectionHeading>{ui.about.timelineHeading}</SectionHeading>
        <Timeline />
      </div>
    </>
  );
}
