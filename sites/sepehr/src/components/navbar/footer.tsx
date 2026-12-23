import { IconBrandGithub, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { profile, ui } from "@/data/site";

const ICONS = {
  x: IconBrandX,
  linkedin: IconBrandLinkedin,
  github: IconBrandGithub,
} as const;

export function Footer() {
  return (
    <footer className="relative mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3 border-t border-neutral-100 bg-white px-6 py-3 md:px-10 dark:border-neutral-800 dark:bg-neutral-900">
      <p className="text-xs text-neutral-500 dark:text-neutral-400">
        <span>{ui.footer.copyright}</span>
        <span aria-hidden className="px-1.5">
          ·
        </span>
        <span>{profile.footerNote}</span>
        <span aria-hidden className="px-1.5">
          ·
        </span>
        <a
          href={ui.footer.creditUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="underline underline-offset-2 transition-colors hover:text-neutral-700 dark:hover:text-neutral-200"
        >
          {ui.footer.credit}
        </a>
      </p>
      <div className="flex items-center justify-center gap-0">
        {profile.socials.map((social) => {
          const Icon = ICONS[social.icon as keyof typeof ICONS];
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={ui.footer.social(social.label)}
              className="flex size-8 items-center justify-center rounded-md transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <Icon className="size-4 text-neutral-500 transition-colors hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200" />
            </a>
          );
        })}
      </div>
    </footer>
  );
}
