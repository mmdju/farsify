"use client";
import React, { useState } from "react";
import { useI18n } from "@/i18n/context";

const defaultFormState = {
  name: "",
  email: "",
  message: "",
};

export const Contact = () => {
  const { t } = useI18n();
  const [formData, setFormData] = useState(defaultFormState);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${t.contact.heading} — ${formData.name}`
    );
    const body = encodeURIComponent(
      `${formData.message}\n\n${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${t.contact.email}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-lg bg-neutral-100 px-3.5 text-sm text-neutral-700 placeholder:text-secondary transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-400/60 dark:bg-neutral-800 dark:text-neutral-200 dark:focus:bg-neutral-800";

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          aria-label={t.contact.namePlaceholder}
          placeholder={t.contact.namePlaceholder}
          className={`${inputClass} h-11`}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          aria-label={t.contact.emailPlaceholder}
          placeholder={t.contact.emailPlaceholder}
          className={`${inputClass} h-11`}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>
      <textarea
        name="message"
        required
        aria-label={t.contact.messagePlaceholder}
        placeholder={t.contact.messagePlaceholder}
        rows={7}
        className={`${inputClass} mt-4 py-3 leading-relaxed`}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      />
      <button
        className="mt-4 h-11 w-full cursor-pointer rounded-lg bg-neutral-900 px-4 text-sm font-bold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 dark:focus-visible:ring-offset-neutral-900"
        type="submit"
      >
        {t.contact.submit}
      </button>
      <p className="mt-3 text-[13px] leading-6 text-secondary">
        {t.contact.formNote}
      </p>
    </form>
  );
};
