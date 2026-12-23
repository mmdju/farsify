export type Lab = {
  slug: string;
  title: string;
  description: string;
  /** Label shown under the card on the home page. */
  cardLabel: string;
  /** Which home showcase the lab appears in (all 8 by default). */
  inShowcase: boolean;
  /** Container classes for the live demo on the lab page. */
  demoClassName: string;
  /** Extra wrapper classes for the home card preview. */
  cardClassName?: string;
  /** The lab page uses a shared-element transition. */
  sharedTransition?: boolean;
};

export const labs: Lab[] = [
  {
    slug: "glass-carousel",
    title: "Glass Carousel",
    description:
      "A small study in making a horizontal carousel feel like a row of objects you can reach out and touch. Drag through the glass orbs",
    cardLabel: "Glass Carousel",
    inShowcase: true,
    demoClassName:
      "mt-6 grid min-h-[31rem] place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 px-5 py-8 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
    cardClassName: "origin-center scale-[0.72]",
    sharedTransition: true,
  },
  {
    slug: "soft-icons",
    title: "Soft Icons",
    description:
      "A set of familiar controls with a softer touch. Each icon morphs into its alternate state with a small, springy transition.",
    cardLabel: "Soft Icons",
    inShowcase: true,
    demoClassName:
      "mt-6 grid min-h-[26rem] place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 px-5 py-8 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
    cardClassName: "w-full max-w-[360px]",
  },
  {
    slug: "roller-stepper",
    title: "Roller Stepper",
    description: "A mechanical quantity control that turns a simple stepper into a small physical interaction.",
    cardLabel: "Roller Stepper",
    inShowcase: true,
    demoClassName:
      "mt-6 h-[26rem] overflow-hidden rounded-2xl border border-border/60 bg-muted/55 p-5 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
    cardClassName: "h-[26rem] w-[28rem] max-w-full",
  },
  {
    slug: "hydration-timeline",
    title: "Hydration Timeline",
    description: "A compact hydration tracker that lets you move through days and unfold a daily report.",
    cardLabel: "Hydration Timeline",
    inShowcase: true,
    demoClassName:
      "mt-6 grid min-h-[26rem] place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 p-5 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
    cardClassName: "w-[266px] -translate-y-2.5",
  },
  {
    slug: "glass-timer-button",
    title: "Glass Timer Button",
    description: "A glass timer control that changes shape as the countdown moves between its states.",
    cardLabel: "Glass Timer Button",
    inShowcase: true,
    demoClassName:
      "mt-6 grid min-h-[22rem] place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 px-5 py-8 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
  },
  {
    slug: "saas-metrics-3d",
    title: "SaaS Metrics 3D",
    description: "A three-dimensional metrics study that compares the performance of familiar SaaS products.",
    cardLabel: "SaaS Metrics 3D",
    inShowcase: true,
    demoClassName:
      "mt-6 overflow-hidden rounded-2xl border border-border/60 bg-muted/55 p-3 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8 sm:p-4",
  },
  {
    slug: "search-input",
    title: "Depth Search Input",
    description: "A search field that turns its magnifying-glass icon into a caret when you start typing.",
    cardLabel: "Depth Search Input",
    inShowcase: true,
    demoClassName: "relative mt-6 h-64 overflow-hidden rounded-2xl border border-border/60 sm:mt-8",
  },
  {
    slug: "character-facial-animation",
    title: "Character Facial Animation",
    description:
      "A little character study in gaze, expression, and the personality that motion can add to an interface.",
    cardLabel: "Character Facial Animation",
    inShowcase: true,
    demoClassName:
      "mt-6 grid min-h-[26rem] place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 p-5 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
    sharedTransition: true,
  },
  {
    slug: "glass-buttons",
    title: "Glass Buttons",
    description: "A small payment action bar where the glass container reshapes around each set of choices.",
    cardLabel: "Glass Buttons",
    inShowcase: false,
    demoClassName:
      "[--info:oklch(0.715_0.151_244)] [--success:oklch(0.728_0.204_151.5)] mt-6 grid min-h-[22rem] place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 px-5 py-8 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8",
  },
  {
    slug: "glass-stack-picker",
    title: "Glass Stack Picker",
    description:
      "A tactile wheel for moving through a stack of validation checks. Drag, scroll, or use the arrow keys to bring each glass card into focus.",
    cardLabel: "Glass Stack Picker",
    inShowcase: false,
    demoClassName:
      "[--info:oklch(0.715_0.151_244)] [--spectrum-peach:oklch(0.88_0.09_49)] [--spectrum-violet:oklch(0.65_0.21_292)] [--success:oklch(0.728_0.204_151.5)] mt-6 grid aspect-square place-items-center overflow-hidden rounded-2xl border border-border/60 bg-muted/55 p-5 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:mt-8 sm:p-6",
  },
];

export const showcaseLabs = labs.filter((lab) => lab.inShowcase);

export function getLab(slug: string) {
  return labs.find((lab) => lab.slug === slug);
}
