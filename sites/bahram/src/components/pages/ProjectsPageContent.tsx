"use client";

import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Products } from "@/components/Products";
import { useI18n } from "@/i18n/context";

export function ProjectsPageContent() {
  const { t } = useI18n();
  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        ⚡
      </span>
      <Heading className="mb-6 font-black md:mb-8">
        {t.projects.heading}
      </Heading>
      <Products />
    </Container>
  );
}
