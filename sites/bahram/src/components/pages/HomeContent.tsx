"use client";

import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Products } from "@/components/Products";
import { TechStack } from "@/components/TechStack";
import { useI18n } from "@/i18n/context";

export function HomeContent() {
  const { t } = useI18n();
  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        👋
      </span>
      <Heading className="font-black">{t.home.heading}</Heading>
      <Paragraph className="mt-5 max-w-2xl">
        {t.home.intro1Before}
        <Highlight>{t.home.intro1Highlight}</Highlight>
        {t.home.intro1After}
      </Paragraph>
      <Paragraph className="mt-4 max-w-2xl">
        {t.home.intro2Before}
        <Highlight>{t.home.intro2Highlight}</Highlight>
        {t.home.intro2After}
      </Paragraph>
      <Heading
        as="h2"
        className="mb-5 mt-16 text-xl font-black md:mt-20 md:text-2xl lg:text-2xl"
      >
        {t.home.workingOn}
      </Heading>
      <Products />
      <TechStack />
    </Container>
  );
}
