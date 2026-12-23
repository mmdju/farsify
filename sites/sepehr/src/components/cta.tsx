import { ui } from "@/data/site";
import { SectionHeading, Subheading } from "./section-heading";
import { ContactForm } from "./contact-form";

/** closing "get in touch" block */
export function CTA() {
  return (
    <div className="mx-auto my-4 w-full max-w-lg px-4 py-6">
      <SectionHeading>{ui.home.ctaHeading}</SectionHeading>
      <Subheading className="max-w-lg pt-4">{ui.home.ctaBody}</Subheading>
      <ContactForm />
    </div>
  );
}
