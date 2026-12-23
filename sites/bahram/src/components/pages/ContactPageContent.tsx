"use client";

import { Contact } from "@/components/Contact";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { useI18n } from "@/i18n/context";

export function ContactPageContent() {
  const { t } = useI18n();
  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        ✉️
      </span>
      <Heading className="font-black">{t.contact.heading}</Heading>
      <Paragraph className="mt-4 max-w-2xl">{t.contact.intro}</Paragraph>
      <Paragraph className="mt-3 max-w-2xl">
        {t.contact.emailLabel}:{" "}
        <a
          href={`mailto:${t.contact.email}`}
          dir="ltr"
          className="inline-block font-medium text-primary underline underline-offset-4"
        >
          {t.contact.email}
        </a>
      </Paragraph>
      <div className="mt-8">
        <Contact />
      </div>
    </Container>
  );
}
