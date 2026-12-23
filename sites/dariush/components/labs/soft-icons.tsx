"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { playSound } from "@/lib/utils";

/* Soft Icons
 * Nine familiar controls whose glyphs morph into an alternate state with a
 * shared spring. Every icon is a real button, so click, tap, Enter and Space
 * all toggle it, and reduced-motion flattens the transitions. */

const FLASH =
  "M 10.7 3.2 C 10.4 4.4 10 6.1 9.6 7.3 C 10.8 7.3 12.1 7.3 13.3 7.3 C 14 7.3 14.5 8.1 14.1 8.5 C 11.8 10.6 9.5 12.8 7.2 14.9 C 7.4 13.3 7.9 11.8 8.3 10.2 C 7 10.2 5.5 10.2 4.3 10.2 C 3.6 10.2 3.3 9.6 3.9 9.1 C 6.1 7.1 8.4 5.1 10.7 3.2 Z";

const FLAME =
  "M 9.6 3.1 C 9.45 4.65 9.9 6 11.2 7.25 C 12.85 8.85 13.9 10.2 13.9 11.25 C 13.9 13.6 11.75 15 9.1 15 C 6.35 15 4.1 13.25 4.1 10.75 C 4.1 9.45 4.55 8.35 5.15 7.85 C 5.35 9.1 6.1 9.6 7.1 9.45 C 8.65 9.25 8.55 7.7 7.9 6.5 C 7.35 5.3 8.2 3.85 9.6 3.1 Z";

const MUSIC_NOTE =
  "M 8.05 11.9 C 8.05 9.25 8.05 5.6 8.05 3.2 C 8.05 2.65 8.4 2.5 8.85 2.65 C 10.8 3.2 13.1 3.8 15 4.35 C 15.35 4.45 15.5 4.7 15.5 5.1 C 15.5 5.95 15.5 6.8 15.5 7.65 C 15.5 8.3 15.25 8.55 14.75 8.4 C 13.1 7.9 11.35 7.4 9.45 6.9 C 9.45 8.6 9.45 10.3 9.45 11.9 C 9.45 12.35 9.2 12.6 8.9 12.6 C 8.45 12.6 8.05 12.35 8.05 11.9 C 8.05 11.9 8.05 11.9 8.05 11.9 C 8.05 11.9 8.05 11.9 8.05 11.9 Z";

const MUSIC_DOT =
  "M 6.3 9.05 C 7.15 9.05 7.95 9.38 8.52 9.95 C 9.09 10.52 9.45 11.3 9.45 12.2 C 9.45 13.1 9.09 13.88 8.52 14.45 C 7.95 15.02 7.15 15.35 6.3 15.35 C 5.45 15.35 4.65 15.02 4.08 14.45 C 3.51 13.88 3.15 13.1 3.15 12.2 C 3.15 11.3 3.51 10.52 4.08 9.95 C 4.65 9.38 5.45 9.05 6.3 9.05 Z";

const LEAF =
  "M 4.7 15.55 C 4.1 15.5 3.9 15.1 4.1 14.5 C 4.2 13.9 4.5 13.2 4.7 12.7 C 3.7 11.4 3.4 10.1 3.6 8.8 C 4.2 4.9 7.5 3.5 14.2 3.5 C 14.5 3.5 14.7 3.8 14.7 4.2 C 14.7 9.6 13.2 12.6 9.8 13.2 C 8.5 13.5 6.8 13.4 5.7 13.3 C 5.5 13.9 5.35 14.6 5.2 15.1 C 5.1 15.5 4.9 15.6 4.7 15.55 Z M 5.2 12.4 C 6 10.5 7.2 9 9.4 7.9 C 9.9 7.65 10.4 8 10.4 8.45 C 10.4 8.8 10.15 9.05 9.85 9.2 C 8.3 10 7.25 11.2 6.5 12.8 C 6.15 13.5 5.65 13.6 5.25 13.25 C 5.05 13.05 5.05 12.75 5.2 12.4 Z";

const FIRE =
  "M 9.2 15.4 C 6.2 15.4 4.1 13.5 4.1 10.9 C 4.1 8.8 5.1 7.5 6.3 6.3 C 7.5 5.1 7.8 4.2 8 2.8 C 8.2 2.3 8.7 2.4 9.1 2.9 C 10.5 4.5 10.9 6.4 10.1 8.8 C 10.8 8.5 11.6 7.3 12 7.3 C 12.4 7.3 12.6 7.4 12.9 7.9 C 14.2 9.7 14.6 11 14.2 12.5 C 13.8 14.3 12.1 15.4 9.2 15.4 Z M 9.2 10.6 C 9.2 10.6 9.2 10.6 9.2 10.6 C 9.2 10.6 9.2 10.6 9.2 10.6 C 9.2 10.6 9.2 10.6 9.2 10.6 C 9.2 10.6 9.2 10.6 9.2 10.6 C 9.2 10.6 9.2 10.6 9.2 10.6 C 9.2 10.6 9.2 10.6 9.2 10.6 Z";

const WAVE_INNER = "M 13 6.8 C 13.6 8.1 13.6 9.9 13 11.2";
const WAVE_OUTER = "M 14.65 5.25 C 16.2 7.3 16.2 10.7 14.65 12.75";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const solid = {
  fill: "currentColor",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinejoin: "round",
} as const;

const spring = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.65,
} as const;

const MENU_TOP = "M 3.5 6.4 L 14.5 6.4";
const MENU_BOTTOM = "M 3.5 11.6 L 10.7 11.6";
const PLAY = "M 5.5 4.1 C 5.5 3.65 5.9 3.42 6.35 3.65 C 8.1 4.72 11.3 6.72 13.48 8.05 C 14.1 8.42 14.35 8.85 14.35 9 C 14.35 9.15 14.1 9.58 13.48 9.95 C 11.3 11.28 8.1 13.28 6.35 14.35 C 5.9 14.58 5.5 14.35 5.5 13.9 C 5.5 10.63 5.5 7.37 5.5 4.1 Z";
const LOCK_SHACKLE = "M 6.2 7.7 L 6.2 6.2 C 6.2 4.65 7.45 3.4 9 3.4 C 10.55 3.4 11.8 4.65 11.8 6.2 L 11.8 7.7";
const LOCK_BODY = "M 6.1 7.7 L 11.9 7.7 C 12.81 7.7 13.55 8.44 13.55 9.35 L 13.55 12.85 C 13.55 13.76 12.81 14.5 11.9 14.5 L 6.1 14.5 C 5.19 14.5 4.45 13.76 4.45 12.85 L 4.45 9.35 C 4.45 8.44 5.19 7.7 6.1 7.7 Z";
const EXPAND = "M 10.6 7.4 L 14.2 3.8 M 9.9 3.8 L 14.2 3.8 L 14.2 8.1 M 7.4 10.6 L 3.8 14.2 M 8.1 14.2 L 3.8 14.2 L 3.8 9.9";

function IconFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg width="30" height="30" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

type IconProps = {
  active: boolean;
  transition?: any;
  reducedMotion?: boolean;
};

type SoftIcon = {
  name: string;
  alternate: string;
  Icon: (props: IconProps) => React.ReactElement | null;
};

function SunMoonMorph({
  active,
  reducedMotion = false,
  size = 30,
}: {
  active: boolean;
  reducedMotion?: boolean;
  size?: number;
}) {
  const transition: any = reducedMotion
    ? { duration: 0 }
    : { type: "tween", duration: 0.28, ease: [0.45, 0, 0.55, 1] };
  const rays = [
    ["M 9 2.9 L 9 4.45", "M 9 5.2 L 9 5.2"],
    ["M 9 13.55 L 9 15.1", "M 9 12.8 L 9 12.8"],
    ["M 2.9 9 L 4.45 9", "M 5.2 9 L 5.2 9"],
    ["M 13.55 9 L 15.1 9", "M 12.8 9 L 12.8 9"],
    ["M 4.7 4.7 L 5.8 5.8", "M 6.2 6.2 L 6.2 6.2"],
    ["M 12.2 12.2 L 13.3 13.3", "M 11.8 11.8 L 11.8 11.8"],
    ["M 13.3 4.7 L 12.2 5.8", "M 11.8 6.2 L 11.8 6.2"],
    ["M 5.8 12.2 L 4.7 13.3", "M 6.2 11.8 L 6.2 11.8"],
  ] as const;

  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
      <motion.path
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
        d={"M 9 6.9 C 9.6 6.9 10.16 7.15 10.55 7.55 C 10.9 7.95 11.1 8.45 11.1 9 C 11.1 10.16 10.16 11.1 9 11.1 C 7.84 11.1 6.9 10.16 6.9 9 C 6.9 7.84 7.84 6.9 9 6.9 Z"}
        initial={false}
        animate={{
          d: active
            ? "M 8.2 4.2 C 7.95 6.1 8.9 7.9 10.5 8.85 C 11.55 9.45 12.55 9.6 13.55 9.35 C 13.2 12 11.35 13.85 9 13.85 C 6.45 13.85 4.35 11.9 4.35 9.35 C 4.35 6.75 5.95 4.55 8.2 4.2 Z"
            : "M 9 6.9 C 9.6 6.9 10.16 7.15 10.55 7.55 C 10.9 7.95 11.1 8.45 11.1 9 C 11.1 10.16 10.16 11.1 9 11.1 C 7.84 11.1 6.9 10.16 6.9 9 C 6.9 7.84 7.84 6.9 9 6.9 Z",
        }}
        transition={transition}
      />
      {rays.map(([sun, moon]) => (
        <motion.path
          key={sun}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          d={sun}
          initial={false}
          animate={{ d: active ? moon : sun, opacity: active ? 0 : 1 }}
          transition={transition}
        />
      ))}
    </svg>
  );
}

const icons: SoftIcon[] = [
  {
    name: "Menu",
    alternate: "Cancel",
    Icon: function MenuIcon({ active, transition }) {
      return (
        <IconFrame>
          <motion.path
            {...stroke}
            strokeWidth={2}
            d={MENU_TOP}
            initial={false}
            animate={{ d: active ? "M 4.4 4.4 L 13.6 13.6" : MENU_TOP }}
            transition={transition}
          />
          <motion.path
            {...stroke}
            strokeWidth={2}
            d={MENU_BOTTOM}
            initial={false}
            animate={{ d: active ? "M 4.4 13.6 L 13.6 4.4" : MENU_BOTTOM }}
            transition={transition}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Play",
    alternate: "Pause",
    Icon: function PlayIcon({ active, transition }) {
      return (
        <IconFrame>
          <motion.path
            {...solid}
            d={PLAY}
            initial={false}
            animate={{
              d: active
                ? "M 5.85 3.6 C 6.6 3.6 7.2 3.8 7.2 4.25 C 7.2 6.75 7.2 9.25 7.2 11.75 C 7.2 13.25 7.2 13.75 7.2 13.75 C 7.2 14.2 6.6 14.4 5.85 14.4 C 5.55 14.4 5.2 14.2 5.2 13.75 C 5.2 10.6 5.2 7.4 5.2 4.25 C 5.2 3.8 5.55 3.6 5.85 3.6 Z"
                : PLAY,
            }}
            transition={transition}
          />
          <motion.rect
            {...solid}
            x="10.8"
            y="3.6"
            width="0"
            height="10.8"
            rx=".65"
            initial={false}
            animate={{ width: active ? 2 : 0, opacity: active ? 1 : 0 }}
            transition={transition}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Sun",
    alternate: "Moon",
    Icon: function SunIcon({ active, reducedMotion }) {
      return <SunMoonMorph active={active} reducedMotion={reducedMotion} />;
    },
  },
  {
    name: "Flash",
    alternate: "Fire",
    Icon: function FlashIcon({ active, reducedMotion }) {
      return (
        <IconFrame>
          <motion.path
            {...solid}
            d={FLASH}
            initial={false}
            animate={{ d: active ? FLAME : FLASH }}
            transition={reducedMotion ? { duration: 0 } : { type: "tween", duration: 0.28, ease: [0.45, 0, 0.55, 1] }}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Lock",
    alternate: "Unlock",
    Icon: function LockIcon({ active, transition }) {
      return (
        <IconFrame>
          <motion.path
            {...stroke}
            d={LOCK_SHACKLE}
            initial={false}
            animate={{
              d: active
                ? "M 9.5 8 L 9.5 6.1 C 9.5 4.55 10.7 3.3 12.2 3.3 C 13.7 3.3 14.9 4.55 14.9 6.1 L 14.9 8.1"
                : LOCK_SHACKLE,
            }}
            transition={transition}
          />
          <motion.path
            {...solid}
            d={LOCK_BODY}
            initial={false}
            animate={{
              d: active
                ? "M 5.1 8 L 10.1 8 C 10.98 8 11.7 8.72 11.7 9.6 L 11.7 12.7 C 11.7 13.58 10.98 14.3 10.1 14.3 L 5.1 14.3 C 4.22 14.3 3.5 13.58 3.5 12.7 L 3.5 9.6 C 3.5 8.72 4.22 8 5.1 8 Z"
                : LOCK_BODY,
            }}
            transition={transition}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Expand",
    alternate: "Collapse",
    Icon: function ExpandIcon({ active, transition }) {
      return (
        <IconFrame>
          <motion.path
            {...stroke}
            d={EXPAND}
            initial={false}
            animate={{
              d: active
                ? "M 14.2 3.8 L 10.3 7.7 M 13.4 7.7 L 10.3 7.7 L 10.3 4.6 M 3.8 14.2 L 7.7 10.3 M 4.6 10.3 L 7.7 10.3 L 7.7 13.4"
                : EXPAND,
            }}
            transition={transition}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Music",
    alternate: "Headphones",
    Icon: function MusicIcon({ active, reducedMotion }) {
      const transition: any = reducedMotion
        ? { duration: 0 }
        : { type: "tween", duration: 0.2, ease: [0.25, 0.75, 0.35, 1] };
      return (
        <IconFrame>
          <motion.path
            fill="currentColor"
            d={MUSIC_NOTE}
            initial={false}
            animate={{
              d: active
                ? "M 3 10.4 C 3 7 5.7 2.7 9 2.7 C 12.3 2.7 15 5.5 15 9 C 15 10.4 15 11.7 15 13.1 C 15 14.25 14.1 15.2 12.85 15.2 C 12.65 15.2 12.4 15.2 12.2 15.2 C 11.15 15.2 10.35 14.25 10.35 13.1 C 10.35 12.3 10.35 11.15 10.35 10.35 C 10.35 9.4 10.75 8.95 11.55 8.95 C 12.3 8.95 12.9 9.15 13.3 9.5 C 13.3 6.75 11.7 4.75 9 4.75 C 6.3 4.75 4.7 6.75 4.7 9.5 C 4.2 9.75 3.6 10.05 3 10.4 Z"
                : MUSIC_NOTE,
            }}
            transition={transition}
          />
          <motion.path
            fill="currentColor"
            d={MUSIC_DOT}
            initial={false}
            animate={{
              d: active
                ? "M 5.3 8.95 C 6.6 8.95 7.65 9.25 7.65 10.45 C 7.65 11.3 7.65 12.25 7.65 13.1 C 7.65 14.25 6.7 15.2 5.5 15.2 C 5.3 15.2 5 15.2 4.8 15.2 C 3.8 15.2 3 14.25 3 13.1 C 3 12.25 3 11.3 3 10.45 C 3 9.85 3.35 9.4 3.85 9.15 C 4.25 8.95 4.75 8.95 5.3 8.95 Z"
                : MUSIC_DOT,
            }}
            transition={transition}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Leaf",
    alternate: "Fire",
    Icon: function LeafIcon({ active, reducedMotion }) {
      return (
        <IconFrame>
          <motion.path
            fill="currentColor"
            fillRule="evenodd"
            d={LEAF}
            initial={false}
            animate={{ d: active ? FIRE : LEAF }}
            transition={reducedMotion ? { duration: 0 } : { type: "tween", duration: 0.18, ease: [0.45, 0, 0.55, 1] }}
          />
        </IconFrame>
      );
    },
  },
  {
    name: "Volume",
    alternate: "Muted volume",
    Icon: function VolumeIcon({ active, reducedMotion }) {
      const transition: any = reducedMotion
        ? { duration: 0 }
        : { type: "tween", duration: 0.28, ease: [0.45, 0, 0.55, 1] };
      return (
        <IconFrame>
          <path
            {...solid}
            d="M 4.6 6.7 L 5.8 6.7 L 9 3.55 C 9.55 3.05 10.2 3.45 10.2 4.1 L 10.2 13.9 C 10.2 14.55 9.55 14.95 9 14.45 L 5.8 11.3 L 4.6 11.3 C 3.85 11.3 3.25 10.7 3.25 9.95 L 3.25 8.05 C 3.25 7.3 3.85 6.7 4.6 6.7 Z"
          />
          <motion.path
            {...stroke}
            d={WAVE_INNER}
            initial={false}
            animate={{ d: active ? "M 13.15 7.35 C 14.05 8.45 14.95 9.55 15.85 10.65" : WAVE_INNER }}
            transition={transition}
          />
          <motion.path
            {...stroke}
            d={WAVE_OUTER}
            initial={false}
            animate={{ d: active ? "M 15.85 7.35 C 14.95 8.45 14.05 9.55 13.15 10.65" : WAVE_OUTER }}
            transition={transition}
          />
        </IconFrame>
      );
    },
  },
];

function SoftIconButton({ name, alternate, Icon }: SoftIcon) {
  const [active, setActive] = useState(false);
  const lastSound = useRef(-Infinity);
  const reducedMotion = useReducedMotion() === true;

  return (
    <button
      type="button"
      aria-label={active ? `Return to ${name} icon` : `Morph ${name} icon to ${alternate}`}
      aria-pressed={active}
      onClick={() => {
        const now = performance.now();
        if (now - lastSound.current >= 50) {
          lastSound.current = now;
          playSound("select", { emphasis: "subtle", direction: active ? "back" : "forward" });
        }
        setActive((value) => !value);
      }}
      className="mx-auto grid size-11 place-items-center rounded-lg text-foreground outline-none focus-visible:ring-2 focus-visible:ring-foreground/70 focus-visible:ring-offset-4 focus-visible:ring-offset-muted"
    >
      <Icon active={active} transition={reducedMotion ? { duration: 0 } : spring} reducedMotion={reducedMotion} />
    </button>
  );
}

export function SoftIcons() {
  return (
    <div className="w-full max-w-[360px] text-foreground">
      <div className="grid grid-cols-3 gap-x-4 gap-y-8">
        {icons.map((icon) => (
          <SoftIconButton {...icon} key={icon.name} />
        ))}
      </div>
    </div>
  );
}

export function SoftIconsPreview() {
  return <SoftIcons />;
}
