import { motion, useReducedMotion } from "motion/react";
import { postsNewestFirst, profile, projects, ui } from "@/data/site";
import { useHydrated } from "@/lib/use-hydrated";
import { Flipper } from "@/components/flipper";
import { SectionHeading } from "@/components/section-heading";
import { Projects } from "@/components/projects";
import { LandingBlogs } from "@/components/landing-blogs";
import { Experiences } from "@/components/experiences";
import { Testimonials } from "@/components/testimonials";
import { CTA } from "@/components/cta";

export function Home() {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const hide = hydrated && !reduce;

  return (
    <>
      {/* ------------------------------------------------------------- hero */}
      <div className="flex flex-col sm:flex-row sm:items-center">
        <motion.div
          initial={hide ? { opacity: 0, filter: "blur(10px)", y: 10 } : false}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-primary px-4 text-2xl font-bold tracking-normal md:text-4xl">
            {profile.name}
          </h1>
        </motion.div>
        <Flipper words={profile.roles} />
      </div>

      <motion.div
        initial={hide ? { opacity: 0, filter: "blur(6px)" } : false}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, delay: 0.12 }}
      >
        <p className="text-secondary max-w-lg px-4 pt-4 text-sm md:text-base">
          {profile.intro}
        </p>
      </motion.div>

      {/* --------------------------------------------------------- projects */}
      <div className="section-inset my-4 border-y border-neutral-100 px-4 py-6 dark:border-neutral-800">
        <SectionHeading>{ui.home.projectsHeading}</SectionHeading>
        <Projects items={projects.slice(0, 3)} />
      </div>

      {/* ------------------------------------------------------------- blog */}
      <div className="px-4 py-6">
        <SectionHeading className="mb-4">{ui.home.blogHeading}</SectionHeading>
        <LandingBlogs items={postsNewestFirst.slice(0, 3)} titleAs="h3" />
      </div>

      {/* ------------------------------------------------------- experience */}
      <div className="section-inset my-10 border-y border-neutral-100 px-4 py-6 dark:border-neutral-800">
        <SectionHeading>{ui.home.experienceHeading}</SectionHeading>
        <Experiences />
      </div>

      {/* ----------------------------------------------------- testimonials */}
      <div className="my-4 px-4 py-4">
        <SectionHeading className="mb-4">{ui.home.testimonialsHeading}</SectionHeading>
        <Testimonials />
      </div>

      {/* ---------------------------------------------------------------- cta */}
      <CTA />
    </>
  );
}
