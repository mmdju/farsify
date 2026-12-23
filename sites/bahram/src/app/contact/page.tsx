import type { Metadata } from "next";
import { ContactPageContent } from "@/components/pages/ContactPageContent";
import { getDictionary } from "@/i18n/dictionary";

const t = getDictionary("fa");

export const metadata: Metadata = {
  title: `${t.contact.heading} | ${t.meta.name}`,
  description: t.meta.description,
  openGraph: {
    title: `${t.contact.heading} | ${t.meta.name}`,
    description: t.meta.description,
    images: ["/images/og.png"],
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
