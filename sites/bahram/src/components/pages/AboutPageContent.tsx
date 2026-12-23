"use client";

import About from "@/components/About";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { useI18n } from "@/i18n/context";

export function AboutPageContent() {
  const { t } = useI18n();
  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        💬
      </span>
      <Heading className="font-black">{t.about.heading}</Heading>
      <About />
    </Container>
  );
}
