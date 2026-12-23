import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/* Navigation */
export const IconBolt = (p: IconProps) => (
  <Icon {...p}>
    <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" />
  </Icon>
);

export const IconMessage2 = (p: IconProps) => (
  <Icon {...p}>
    <path d="M8 9h8" />
    <path d="M8 13h6" />
    <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z" />
  </Icon>
);

export const IconBriefcase2 = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" />
    <path d="M3 13h18" />
  </Icon>
);

export const IconArticle = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 8h10" />
    <path d="M7 12h10" />
    <path d="M7 16h6" />
  </Icon>
);

export const IconMail = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6l9 -6" />
  </Icon>
);

/* Socials */
export const IconBrandGithub = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
  </Icon>
);

export const IconBrandLinkedin = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M8 11v5" />
    <path d="M8 8v.01" />
    <path d="M12 16v-5" />
    <path d="M16 16v-3a2 2 0 0 0 -4 0v3" />
  </Icon>
);

export const IconBrandTwitter = (p: IconProps) => (
  <Icon {...p}>
    <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c0 -.249 1.51 -2.772 1.818 -4.013z" />
  </Icon>
);

/* Layout & controls */
export const IconLayoutSidebarRightCollapse = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M15 4v16" />
    <path d="M11 10l-2 2l2 2" />
  </Icon>
);

export const IconFileText = (p: IconProps) => (
  <Icon {...p}>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
    <path d="M9 13h6" />
    <path d="M9 17h6" />
  </Icon>
);

export const IconMoon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
  </Icon>
);

export const IconSun = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M3 12h1" />
    <path d="M12 3v1" />
    <path d="M20 12h1" />
    <path d="M12 20v1" />
    <path d="M5.6 5.6l.7 .7" />
    <path d="M17.7 17.7l.7 .7" />
    <path d="M18.4 5.6l-.7 .7" />
    <path d="M6.3 17.7l-.7 .7" />
  </Icon>
);

export const IconCircleCheckFilled = (p: IconProps) => (
  <Icon strokeWidth={2} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 12l2 2l4 -4" />
  </Icon>
);

/* Tech stack */
export const IconBrandNextjs = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 15.5v-7l6 7v-7" />
  </Icon>
);

export const IconBrandReact = (p: IconProps) => (
  <Icon strokeWidth={1.5} {...p}>
    <circle cx="12" cy="12" r="1.6" />
    <ellipse cx="12" cy="12" rx="9" ry="3.8" />
    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
  </Icon>
);

export const IconBrandTypescript = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M9.5 10h5" />
    <path d="M12 10v6.5" />
  </Icon>
);

export const IconBrandNodejs = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3l7.8 4.5v9L12 21l-7.8 -4.5v-9z" />
    <path d="M9.5 15.5v-7l5 7v-7" />
  </Icon>
);

export const IconBrandTailwind = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 10c1.5 -3 4.5 -3 6 0s4.5 3 6 0" />
    <path d="M8 15.5c1.5 -3 4.5 -3 6 0s4.5 3 6 0" />
  </Icon>
);

export const IconDatabase = (p: IconProps) => (
  <Icon {...p}>
    <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
    <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5 -1.25 7.5 -2.8v-6" />
    <path d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5 -1.25 7.5 -2.8v-6" />
  </Icon>
);

export const IconBrandPrisma = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6.5 4.5l9.8 3.2l2.7 10.3l-11.2 2.4l-3.3 -9z" />
    <path d="M6.5 4.5l3.8 10l8.7 3.5" />
  </Icon>
);

export const IconBrandFigma = (p: IconProps) => (
  <Icon {...p}>
    <path d="M8 3h4v6h-4a3 3 0 1 1 0 -6z" />
    <path d="M12 3h4a3 3 0 1 1 0 6h-4z" />
    <path d="M8 9h4v6h-4a3 3 0 1 1 0 -6z" />
    <circle cx="15" cy="12" r="3" />
    <path d="M8 15h4v3a3 3 0 1 1 -4 -3z" />
  </Icon>
);
