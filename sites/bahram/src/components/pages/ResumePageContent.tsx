"use client";

import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { WorkHistory } from "@/components/WorkHistory";
import { useI18n } from "@/i18n/context";

export function ResumePageContent() {
  const { t } = useI18n();
  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        💼
      </span>
      <Heading className="font-black">{t.resume.heading}</Heading>
      <Paragraph className="mt-4 max-w-2xl">
        {t.resume.introBefore}
        <Highlight>{t.resume.introHighlight}</Highlight>
        {t.resume.introAfter}
      </Paragraph>
      <WorkHistory />
    </Container>
  );
}
