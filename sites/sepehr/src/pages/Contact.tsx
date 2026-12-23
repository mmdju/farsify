import { useState } from "react";
import { motion } from "motion/react";
import { aboutCopy, mailTemplates, profile, ui } from "@/data/site";
import { Heading } from "@/components/heading";

const field =
  "w-full rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-700 placeholder:text-neutral-500 shadow-[var(--shadow-soft)] focus:ring-2 focus:ring-neutral-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-200 dark:placeholder:text-neutral-400 dark:focus:ring-neutral-400";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    mailTemplates.contactSubject,
  )}&body=${encodeURIComponent(mailTemplates.contactBody(form))}`;

  return (
    <>
      <Heading title={aboutCopy.contactTitle} subtitle={aboutCopy.contactSubtitle} />

      <div className="section-inset mt-8 border-t border-neutral-100 px-4 py-10 dark:border-neutral-800">
        <form
          className="mx-auto flex max-w-md flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              {ui.contact.nameLabel}
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              required
              className={field}
              placeholder={ui.contact.namePlaceholder}
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              {ui.contact.emailLabel}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              dir="ltr"
              className={`${field} text-left`}
              placeholder={ui.contact.emailPlaceholder}
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              {ui.contact.messageLabel}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className={field}
              placeholder={ui.contact.messagePlaceholder}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-md border border-neutral-200 bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-700 shadow-[0px_4px_8px_0px_var(--color-neutral-200)_inset] transition-colors hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:shadow-[0px_4px_8px_0px_var(--color-neutral-700)_inset]"
          >
            {ui.contact.submit}
          </motion.button>
        </form>
      </div>
    </>
  );
}
