import { testimonials, ui } from "@/data/site";

export function TestimonialCard({
  quote,
  name,
  role,
  initial,
  hidden,
}: {
  quote: string;
  name: string;
  role: string;
  initial: string;
  hidden?: boolean;
}) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="mx-4 flex h-60 w-64 shrink-0 flex-col justify-between gap-4 rounded-xl bg-white p-5 shadow-[var(--shadow-soft)] transition duration-300 hover:shadow-md dark:bg-neutral-900"
    >
      <blockquote className="text-sm text-neutral-700 dark:text-neutral-200">{quote}</blockquote>
      <figcaption className="flex items-center gap-2.5">
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
        >
          {initial}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-medium text-neutral-800 dark:text-neutral-200">
            {name}
          </span>
          <span className="block text-xs text-neutral-500 dark:text-neutral-400">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** infinite, hover-pausable marquee of quotes */
export function Testimonials() {
  const row = [...testimonials, ...testimonials];

  return (
    <div
      role="group"
      aria-label={ui.home.testimonialsHeading}
      tabIndex={0}
      className="marquee-host flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
    >
      <div className="marquee flex w-max py-4">
        {row.map((t, i) => (
          <TestimonialCard
            key={`${t.name}-${i}`}
            quote={t.quote}
            name={t.name}
            role={t.role}
            initial={t.initial}
            hidden={i >= testimonials.length}
          />
        ))}
      </div>
    </div>
  );
}
