import { useState } from "react";
import { motion } from "motion/react";
import { mailTemplates, profile, ui } from "@/data/site";
import { cn } from "@/lib/cn";

/** one line "email + send" form, used at the bottom of the home page */
export function ContactForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");

  const href = `mailto:${profile.email}?subject=${encodeURIComponent(
    mailTemplates.enquirySubject,
  )}&body=${encodeURIComponent(mailTemplates.enquiryBody(email))}`;

  return (
    <form
      className={cn("relative mt-4 max-w-lg", className)}
      onSubmit={(event) => {
        event.preventDefault();
        window.location.href = href;
      }}
    >
      <input
        type="email"
        name="email"
        autoComplete="email"
        dir="ltr"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={ui.enquiry.placeholder}
        aria-label={ui.a11y.email}
        className="w-full rounded-lg bg-white py-3 pr-4 pl-28 text-right text-sm text-neutral-700 shadow-[var(--shadow-soft)] placeholder:text-neutral-500 focus:ring-2 focus:ring-neutral-500 focus:outline-none dark:bg-neutral-800 dark:text-neutral-200 dark:placeholder:text-neutral-400 dark:focus:ring-neutral-400"
      />
      <div className="absolute top-1/2 end-1 -translate-y-1/2">
        <motion.button
          type="submit"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="block rounded-md border border-neutral-200 bg-neutral-100 px-4 py-1.5 text-sm text-neutral-700 shadow-[0px_4px_8px_0px_var(--color-neutral-200)_inset] transition-colors hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:shadow-[0px_4px_8px_0px_var(--color-neutral-700)_inset]"
        >
          {ui.enquiry.submit}
        </motion.button>
      </div>
    </form>
  );
}
