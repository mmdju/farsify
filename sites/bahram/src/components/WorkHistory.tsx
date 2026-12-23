"use client";
import { timeline, education, type TimelineItem } from "@/constants/timeline";
import React from "react";
import { Paragraph } from "./Paragraph";
import { Heading } from "./Heading";
import { IconCircleCheckFilled } from "./icons";
import { useI18n } from "@/i18n/context";

export const WorkHistory = () => {
  const { isFa, t } = useI18n();

  const renderItem = (item: TimelineItem, index: number) => {
    const localized = isFa ? item.fa : item;
    return (
      <div
        className="mt-8 flex flex-col gap-1.5 md:flex-row md:gap-10"
        key={`${localized.company}-${index}`}
      >
        <Paragraph className="shrink-0 text-sm text-secondary lg:text-sm md:w-36 md:pt-1.5">
          {localized.date}
        </Paragraph>
        <div className="min-w-0">
          <Heading
            as="h3"
            className="text-lg text-emerald-600 dark:text-emerald-400 md:text-xl lg:text-xl"
          >
            {localized.company}
          </Heading>
          <Paragraph className="mt-0.5 font-semibold text-primary">
            {localized.title}
          </Paragraph>
          <Paragraph className="mb-3 mt-1 text-sm lg:text-sm">
            {localized.description}
          </Paragraph>

          {localized.responsibilities.map((responsibility) => (
            <Step key={responsibility}>{responsibility}</Step>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div>
      <Heading
        as="h2"
        className="mb-2 mt-14 text-xl font-black md:mt-16 md:text-2xl lg:text-2xl"
      >
        {t.resume.experienceHeading}
      </Heading>
      {timeline.map(renderItem)}

      <Heading
        as="h2"
        className="mb-2 mt-14 text-xl font-black md:mt-16 md:text-2xl lg:text-2xl"
      >
        {t.resume.educationHeading}
      </Heading>
      {education.map(renderItem)}
    </div>
  );
};

const Step = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mt-1.5 flex items-start gap-2">
      <IconCircleCheckFilled
        className="mt-[7px] h-3.5 w-4 shrink-0 text-neutral-400 dark:text-neutral-500"
        aria-hidden="true"
      />
      <Paragraph className="text-sm lg:text-sm">{children}</Paragraph>
    </div>
  );
};
