"use client";

import {
  Fragment,
  memo,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * SaaS Metrics 3D - a metrics dashboard drawn in three dimensions.
 * Layered SVG bars, tooltips and a product switcher. Accent colors are
 * driven by the --metrics-* variables already declared in globals.css.
 * ------------------------------------------------------------------ */

type MetricTone = "green" | "blue" | "yellow" | "rose";

type Metric = {
  badge: string;
  baseY: number;
  delay: number;
  formatter: (value: number) => string;
  height: number;
  label: string;
  tone: MetricTone;
  value: number;
  x: number;
};

const PRODUCTS = [
  {
    id: "slack",
    name: "Slack",
    description: "Workplace communication tool",
    activeUsers: 18.3,
    conversion: 12.8,
    mrr: 75,
    retention: 89,
    activeUsersChange: "7.6% this month",
    conversionChange: "1.8% this month",
    mrrChange: "Market Leader",
    retentionChange: "4.5% this month",
  },
  {
    id: "notion",
    name: "Notion",
    description: "Collaboration & docs platform",
    activeUsers: 8.5,
    conversion: 9.1,
    mrr: 24,
    retention: 70,
    activeUsersChange: "2.7% this month",
    conversionChange: "1.2% this month",
    mrrChange: "2.3% this month",
    retentionChange: "6.4% this month",
  },
  {
    id: "figma",
    name: "Figma",
    description: "Design & prototyping software",
    activeUsers: 10.2,
    conversion: 15.4,
    mrr: 38,
    retention: 93,
    activeUsersChange: "5.9% this month",
    conversionChange: "2.6% this month",
    mrrChange: "8.5% this month",
    retentionChange: "13% this month",
  },
] as const;

type Product = (typeof PRODUCTS)[number];
type ProductId = Product["id"];

const NOTION_ICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="268" preserveAspectRatio="xMidYMid" viewBox="0 0 256 268"><path fill="#FFF" d="M16.092 11.538 164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188Z"/><path d="M164.09.608 16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608ZM69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095l-1.819.125Zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921ZM212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585 52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404l35.84-2.087Z"/></svg>',
)}`;

const FIGMA_ICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg width="54" height="80" viewBox="0 0 54 80" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#figma__clip0_912_3)"><path d="M13.3333 80.0002C20.6933 80.0002 26.6667 74.0268 26.6667 66.6668V53.3335H13.3333C5.97333 53.3335 0 59.3068 0 66.6668C0 74.0268 5.97333 80.0002 13.3333 80.0002Z" fill="#0ACF83"/><path d="M0 39.9998C0 32.6398 5.97333 26.6665 13.3333 26.6665H26.6667V53.3332H13.3333C5.97333 53.3332 0 47.3598 0 39.9998Z" fill="#A259FF"/><path d="M0 13.3333C0 5.97333 5.97333 0 13.3333 0H26.6667V26.6667H13.3333C5.97333 26.6667 0 20.6933 0 13.3333Z" fill="#F24E1E"/><path d="M26.6667 0H40.0001C47.3601 0 53.3334 5.97333 53.3334 13.3333C53.3334 20.6933 47.3601 26.6667 40.0001 26.6667H26.6667V0Z" fill="#FF7262"/><path d="M53.3334 39.9998C53.3334 47.3598 47.3601 53.3332 40.0001 53.3332C32.6401 53.3332 26.6667 47.3598 26.6667 39.9998C26.6667 32.6398 32.6401 26.6665 40.0001 26.6665C47.3601 26.6665 53.3334 32.6398 53.3334 39.9998Z" fill="#1ABCFE"/></g><defs><clipPath id="figma__clip0_912_3"><rect width="53.3333" height="80" fill="white"/></clipPath></defs></svg>',
)}`;

const PRODUCT_ICONS: Record<ProductId, string> = {
  slack: "/icons/slack.svg",
  notion: NOTION_ICON,
  figma: FIGMA_ICON,
};

function MetricBar({
  badge,
  baseY,
  delay,
  formatter,
  height: targetHeight,
  ids,
  label,
  layer,
  tone,
  value: targetValue,
  x,
}: Metric & { ids: Record<string, string>; layer: "backdrop" | "geometry" | "badge" | "annotation" }) {
  const reduce = useReducedMotion();
  const tooltipWidth =
    label === "Active Users" ? 68 : label === "Conv." ? 44 : label === "Retention" ? 56 : 36;
  const tooltipX = x + 13.5;
  const badgeWidth = badge === "Market Leader" ? 105 : 114;
  const badgeX = x + 33 - badgeWidth / 2;
  const badgeY = baseY - 10;
  const valueRef = useRef<SVGTextElement>(null);
  const heightMotion = useMotionValue(targetHeight);
  const valueMotion = useMotionValue(targetValue);
  const springConfig = reduce
    ? { damping: 1000, mass: 0.01, stiffness: 10000 }
    : { damping: 24, mass: 0.82, stiffness: 112, restDelta: 0.01, restSpeed: 0.01 };
  const springHeight = useSpring(heightMotion, springConfig);
  const springValue = useSpring(valueMotion, springConfig);

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        heightMotion.set(targetHeight);
        valueMotion.set(targetValue);
      },
      reduce ? 0 : delay * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [delay, targetHeight, heightMotion, reduce, targetValue, valueMotion]);

  useMotionValueEvent(springValue, "change", (latest) => {
    if (valueRef.current) {
      valueRef.current.textContent = formatter(latest);
    }
  });

  const topY = useTransform(springHeight, (h) => baseY - h);
  const frontPath = useTransform(
    springHeight,
    (h) => `M ${x} ${baseY - h} L ${x + 66} ${baseY - h + -11} L ${x + 66} ${baseY + -11} L ${x} ${baseY} Z`,
  );
  const sidePath = useTransform(
    springHeight,
    (h) => `M ${x} ${baseY - h} L ${x - 39} ${baseY - h - 13} L ${x - 39} ${baseY - 13} L ${x} ${baseY} Z`,
  );
  const topPath = useTransform(
    springHeight,
    (h) => `M ${x} ${baseY - h} L ${x - 39} ${baseY - h - 13} L ${x + 66 - 39} ${baseY - h + -11 - 13} L ${x + 66} ${baseY - h + -11} Z`,
  );
  const highlightPath = useTransform(
    springHeight,
    (h) => `M ${x - 39 + 2} ${baseY - h - 13 + 1} L ${x + 66 - 39 - 1} ${baseY - h + -11 - 13 + 1} L ${x + 66 - 2} ${baseY - h + -11 + 1}`,
  );
  const tooltipY = useTransform(topY, (y) => y - 48);
  const valueY = useTransform(topY, (y) => y + 40);
  const glowY = useTransform(topY, (y) => y - 104);
  const textureY = useTransform(topY, (y) => y + 48);
  const textureHeight = useTransform(springHeight, (h) => Math.max(h - 48, 0));

  if (layer === "backdrop") {
    return (
      <motion.rect
        fill={`url(#${ids[`${tone}Glow`]})`}
        height="104"
        width={105}
        x={x - 39}
        y={glowY}
      />
    );
  }

  if (layer === "geometry") {
    return (
      <g>
        <defs>
          <mask
            height={baseY}
            id={ids[`${tone}TextureMask`]}
            maskUnits="userSpaceOnUse"
            width={105}
            x={x - 39}
            y="0"
          >
            <motion.rect
              fill={`url(#${ids.textureFade})`}
              height={textureHeight}
              width={105}
              x={x - 39}
              y={textureY}
            />
          </mask>
        </defs>
        <motion.path
          d={sidePath}
          fill={`url(#${ids[`${tone}Side`]})`}
          stroke="#ffffff"
          strokeOpacity="0.66"
          strokeWidth="1"
        />
        <motion.path
          d={sidePath}
          fill={`url(#${ids[`${tone}Texture`]})`}
          mask={`url(#${ids[`${tone}TextureMask`]})`}
          opacity="0.32"
        />
        <motion.path
          d={frontPath}
          fill={`url(#${ids[`${tone}Front`]})`}
          stroke="#ffffff"
          strokeOpacity="0.48"
          strokeWidth="0.9"
        />
        <motion.path
          d={frontPath}
          fill={`url(#${ids[`${tone}Texture`]})`}
          mask={`url(#${ids[`${tone}TextureMask`]})`}
          opacity="0.42"
        />
        <motion.path
          d={topPath}
          fill={`url(#${ids[`${tone}Top`]})`}
          stroke="#ffffff"
          strokeOpacity="0.9"
          strokeWidth="1.15"
        />
        <motion.path
          d={highlightPath}
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeOpacity="0.8"
          strokeWidth="1.2"
        />
      </g>
    );
  }

  if (layer === "annotation") {
    return (
      <g>
        <motion.g style={{ y: tooltipY }}>
          <rect
            fill={`url(#${ids[`${tone}Tooltip`]})`}
            height="24"
            rx="5.5"
            stroke="#ffffff"
            strokeOpacity="0.055"
            strokeWidth="0.7"
            width={tooltipWidth}
            x={tooltipX - tooltipWidth / 2}
            y="0"
          />
          <path d={`M ${tooltipX - 4.5} 22 h9 l-4.5 6Z`} fill="#070809" />
          <text
            fill={`url(#${ids.tooltipText})`}
            fontSize="9.25"
            fontWeight="500"
            textAnchor="middle"
            x={tooltipX}
            y="15.5"
          >
            {label}
          </text>
        </motion.g>
        <motion.g style={{ y: valueY }}>
          <text
            ref={valueRef}
            fill={tone === "blue" || tone === "rose" ? "#f7f8f7" : "#202611"}
            fontSize="18"
            fontWeight="600"
            letterSpacing="-0.035em"
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`translate(${x + 33} 0) skewY(-9.46) translate(${-x - 33} 0)`}
            x={x + 33}
            y="0"
          >
            {formatter(springValue.get())}
          </text>
        </motion.g>
      </g>
    );
  }

  if (tone === "blue") {
    return null;
  }

  return (
    <g transform={`translate(${badgeX} ${badgeY}) rotate(-7 ${badgeWidth / 2} 11.5)`}>
      <rect
        fill={`url(#${ids.badgeFill})`}
        height="23"
        rx="11.5"
        stroke="#ffffff"
        strokeOpacity="0.12"
        strokeWidth="0.8"
        width={badgeWidth}
        x="0"
        y="0"
      />
      {badge === "Market Leader" ? (
        <Fragment>
          <circle cx="13" cy="11.5" fill="#c8e72d" opacity="0.12" r="7" />
          <circle cx="13" cy="11.5" fill="none" r="4.5" stroke="#c8e72d" strokeWidth="1.2" />
          <path
            d="M9.5 11.5h7M11.5 9.4l-2 2.1 2 2.1M14.5 9.4l2 2.1-2 2.1"
            fill="none"
            stroke="#c8e72d"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </Fragment>
      ) : (
        <Fragment>
          <circle cx="12" cy="11.5" fill="#22c55e" opacity="0.18" r="7.5" />
          <path
            d="m8.5 12.5 3.5-4 3.5 4M12 8.5v7"
            fill="none"
            stroke="#55e77d"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.4"
          />
        </Fragment>
      )}
      <text
        dominantBaseline="middle"
        fill="#ededeb"
        fontSize="10.2"
        fontWeight="500"
        x={badge === "Market Leader" ? 23 : 22}
        y="11.5"
      >
        {badge}
      </text>
    </g>
  );
}

function MetricsScene({ product }: { product: Product }) {
  const uid = useId().replaceAll(":", "");

  const ids: Record<string, string> = {
    badgeFill: `${uid}-badge-fill`,
    textureFade: `${uid}-texture-fade`,
    greenGlow: `${uid}-green-glow`,
    greenFront: `${uid}-green-front`,
    greenSide: `${uid}-green-side`,
    greenTop: `${uid}-green-top`,
    greenTexture: `${uid}-green-texture`,
    greenTextureMask: `${uid}-green-texture-mask`,
    greenTooltip: `${uid}-green-tooltip`,
    blueGlow: `${uid}-blue-glow`,
    blueFront: `${uid}-blue-front`,
    blueSide: `${uid}-blue-side`,
    blueTop: `${uid}-blue-top`,
    blueTexture: `${uid}-blue-texture`,
    blueTextureMask: `${uid}-blue-texture-mask`,
    blueTooltip: `${uid}-blue-tooltip`,
    roseGlow: `${uid}-rose-glow`,
    roseFront: `${uid}-rose-front`,
    roseSide: `${uid}-rose-side`,
    roseTop: `${uid}-rose-top`,
    roseTexture: `${uid}-rose-texture`,
    roseTextureMask: `${uid}-rose-texture-mask`,
    roseTooltip: `${uid}-rose-tooltip`,
    yellowGlow: `${uid}-yellow-glow`,
    yellowFront: `${uid}-yellow-front`,
    yellowSide: `${uid}-yellow-side`,
    yellowTop: `${uid}-yellow-top`,
    yellowTexture: `${uid}-yellow-texture`,
    yellowTextureMask: `${uid}-yellow-texture-mask`,
    yellowTooltip: `${uid}-yellow-tooltip`,
    platformBody: `${uid}-platform-body`,
    platformDeck: `${uid}-platform-deck`,
    platformRim: `${uid}-platform-rim`,
    platformShadow: `${uid}-platform-shadow`,
    tooltipText: `${uid}-tooltip-text`,
  };

  const activeUsersHeight = 96 + ((product.activeUsers - 8.5) / 9.8) * 128;
  const conversionHeight = 112 + ((product.conversion - 9.1) / 6.3) * 24;
  const mrrHeight = 164 + ((product.mrr - 24) / 51) * 60;
  const retentionHeight = 164 + ((product.retention - 70) / 23) * 65;

  const metrics: Metric[] = [
    {
      badge: product.mrrChange,
      baseY: 322,
      delay: 0.045,
      formatter: (value) => `$${Math.round(value)}M`,
      height: mrrHeight,
      label: "MRR",
      tone: "blue",
      value: product.mrr,
      x: 297,
    },
    {
      badge: product.activeUsersChange,
      baseY: 379,
      delay: 0,
      formatter: (value) => `${value.toFixed(1)}M`,
      height: activeUsersHeight,
      label: "Active Users",
      tone: "green",
      value: product.activeUsers,
      x: 162,
    },
    {
      badge: product.retentionChange,
      baseY: 375,
      delay: 0.09,
      formatter: (value) => `${Math.round(value)}%`,
      height: retentionHeight,
      label: "Retention",
      tone: "yellow",
      value: product.retention,
      x: 443,
    },
    {
      badge: product.conversionChange,
      baseY: 412,
      delay: 0.135,
      formatter: (value) => `${value.toFixed(1)}%`,
      height: conversionHeight,
      label: "Conv.",
      tone: "rose",
      value: product.conversion,
      x: 328,
    },
  ];

  const lastMetric = metrics[metrics.length - 1];

  return (
    <svg aria-hidden="true" className="h-auto w-full overflow-visible" viewBox="0 0 650 500">
      <defs>
        {(["green", "blue", "yellow", "rose"] as MetricTone[]).map((tone) => (
          <linearGradient
            id={ids[`${tone}Tooltip`]}
            x1="0"
            x2="0"
            y1="0"
            y2="1"
            key={tone}
          >
            <stop stopColor="#0c0d0e" />
            <stop offset="0.58" stopColor="#050607" />
            <stop offset="1" stopColor={`var(--metrics-${tone}-tooltip-bottom)`} />
          </linearGradient>
        ))}
        <linearGradient id={ids.tooltipText} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#aeb0b0" />
          <stop offset="0.28" stopColor="#ffffff" />
          <stop offset="0.58" stopColor="#d6d8d8" />
          <stop offset="0.78" stopColor="#ffffff" />
          <stop offset="1" stopColor="#a3a5a5" />
        </linearGradient>
        <linearGradient id={ids.badgeFill} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#252729" />
          <stop offset="1" stopColor="#151719" />
        </linearGradient>
        <linearGradient id={ids.textureFade} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.22" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="0.58" stopColor="#ffffff" stopOpacity="0.58" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={ids.greenGlow} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--metrics-green-glow-a)" stopOpacity="0.76" />
          <stop offset="0.55" stopColor="var(--metrics-green-glow-b)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--metrics-green-glow-c)" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={ids.blueGlow} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--metrics-blue-glow-a)" stopOpacity="0.78" />
          <stop offset="0.55" stopColor="var(--metrics-blue-glow-b)" stopOpacity="0.82" />
          <stop offset="1" stopColor="var(--metrics-blue-glow-c)" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id={ids.roseGlow} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--metrics-rose-glow-a)" stopOpacity="0.78" />
          <stop offset="0.55" stopColor="var(--metrics-rose-glow-b)" stopOpacity="0.82" />
          <stop offset="1" stopColor="var(--metrics-rose-glow-c)" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id={ids.yellowGlow} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--metrics-yellow-glow-a)" stopOpacity="0.78" />
          <stop offset="0.55" stopColor="var(--metrics-yellow-glow-b)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--metrics-yellow-glow-c)" stopOpacity="0.67" />
        </linearGradient>
        <linearGradient id={ids.greenFront} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#64ee68" />
          <stop offset="0.48" stopColor="#38dc57" />
          <stop offset="1" stopColor="#16bd42" />
        </linearGradient>
        <linearGradient id={ids.greenSide} x1="0" x2="1">
          <stop stopColor="#59e965" />
          <stop offset="1" stopColor="#25c84a" />
        </linearGradient>
        <linearGradient id={ids.greenTop} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#55e862" />
          <stop offset="0.55" stopColor="#74fa7b" />
          <stop offset="1" stopColor="#c0ffc3" />
        </linearGradient>
        <pattern id={ids.greenTexture} height="6" patternUnits="userSpaceOnUse" width="6">
          <circle cx="1.5" cy="1.5" fill="#071b0d" r="0.75" />
        </pattern>
        <linearGradient id={ids.blueFront} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#5743e8" />
          <stop offset="0.47" stopColor="#3d50dc" />
          <stop offset="1" stopColor="#1471c8" />
        </linearGradient>
        <linearGradient id={ids.blueSide} x1="0" x2="1">
          <stop stopColor="#5441dc" />
          <stop offset="1" stopColor="#2e5dd0" />
        </linearGradient>
        <linearGradient id={ids.blueTop} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#5b43e9" />
          <stop offset="0.58" stopColor="#765ff7" />
          <stop offset="1" stopColor="#b9afff" />
        </linearGradient>
        <pattern id={ids.blueTexture} height="12" patternUnits="userSpaceOnUse" width="22">
          <path d="M0 7c5-5 11 5 22 0" fill="none" stroke="#4fc3f7" strokeOpacity="0.55" strokeWidth="0.7" />
        </pattern>
        <linearGradient id={ids.roseFront} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ed4f74" />
          <stop offset="0.48" stopColor="#d92f5d" />
          <stop offset="1" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id={ids.roseSide} x1="0" x2="1">
          <stop stopColor="#db3b62" />
          <stop offset="1" stopColor="#a51640" />
        </linearGradient>
        <linearGradient id={ids.roseTop} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#e9486c" />
          <stop offset="0.58" stopColor="#fb7185" />
          <stop offset="1" stopColor="#fecdd3" />
        </linearGradient>
        <pattern id={ids.roseTexture} height="7" patternUnits="userSpaceOnUse" width="7">
          <path d="M0 7 7 0" fill="none" stroke="#650b2a" strokeOpacity="0.48" strokeWidth="0.65" />
        </pattern>
        <linearGradient id={ids.yellowFront} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#f5d34a" />
          <stop offset="0.5" stopColor="#e7c035" />
          <stop offset="1" stopColor="#bc9414" />
        </linearGradient>
        <linearGradient id={ids.yellowSide} x1="0" x2="1">
          <stop stopColor="#f4ce42" />
          <stop offset="1" stopColor="#d1a91d" />
        </linearGradient>
        <linearGradient id={ids.yellowTop} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#f3d046" />
          <stop offset="0.58" stopColor="#ffe477" />
          <stop offset="1" stopColor="#fff5ba" />
        </linearGradient>
        <pattern id={ids.yellowTexture} height="5" patternUnits="userSpaceOnUse" width="5">
          <circle cx="1.25" cy="1.25" fill="#6b520d" r="0.5" />
        </pattern>
        <linearGradient
          id={ids.platformBody}
          x1="0"
          x2="0"
          y1="342"
          y2="488"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--metrics-platform-body-top)" />
          <stop offset="1" stopColor="var(--metrics-platform-body-bottom)" />
        </linearGradient>
        <linearGradient
          id={ids.platformRim}
          x1="0"
          x2="0"
          y1="238"
          y2="472"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--metrics-platform-rim-top)" />
          <stop offset="0.55" stopColor="var(--metrics-platform-rim-mid)" />
          <stop offset="1" stopColor="var(--metrics-platform-rim-bottom)" />
        </linearGradient>
        <linearGradient
          id={ids.platformDeck}
          x1="0"
          x2="0"
          y1="246"
          y2="464"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--metrics-platform-deck-top)" />
          <stop offset="1" stopColor="var(--metrics-platform-deck-bottom)" />
        </linearGradient>
        <filter id={ids.platformShadow} height="140%" width="120%" x="-10%" y="-12%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
          <feOffset dy="8" />
          <feComponentTransfer>
            <feFuncA slope="0.28" type="linear" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g
        filter={`url(#${ids.platformShadow})`}
        transform="translate(325 365) scale(1.06) translate(-325 -365)"
      >
        <path
          d="M26 354Q26 347 35 343L309 240Q317 237 325 240L615 343Q624 347 624 354V368Q624 375 615 379L330 485Q321 488 312 485L35 379Q26 375 26 368Z"
          fill={`url(#${ids.platformBody})`}
          stroke="var(--metrics-platform-lower-edge)"
          strokeWidth="1"
        />
        <path
          d="M26 354Q26 347 35 343L309 240Q317 237 325 240L615 343Q624 347 624 354Q624 360 615 364L330 469Q321 472 312 469L35 364Q26 361 26 354Z"
          fill={`url(#${ids.platformRim})`}
          stroke="var(--metrics-platform-outline)"
          strokeOpacity="0.72"
          strokeWidth="1"
        />
        <path
          d="M41 354Q41 350 47 347L310 249Q317 246 324 249L602 347Q609 350 609 354Q609 358 602 361L329 462Q321 465 313 462L47 361Q41 358 41 354Z"
          fill="var(--metrics-platform-inner)"
          stroke="var(--metrics-platform-inner-outline)"
          strokeOpacity="0.8"
          strokeWidth="0.75"
        />
        <path
          d="M49 353Q49 350 55 348L311 253Q317 251 323 253L594 348Q601 351 601 354Q601 357 594 359L328 457Q321 460 314 457L55 359Q49 357 49 353Z"
          fill={`url(#${ids.platformDeck})`}
          stroke="var(--metrics-platform-deck-outline)"
          strokeOpacity="0.9"
          strokeWidth="0.7"
        />
        <path
          d="M29 350Q31 346 37 343L309 241Q317 238 325 241L613 343Q619 345 622 350"
          fill="none"
          stroke="var(--metrics-platform-top-highlight)"
          strokeLinecap="round"
          strokeOpacity="0.72"
          strokeWidth="1.15"
        />
        <path
          d="M35 365L312 471Q321 474 330 471L615 365"
          fill="none"
          stroke="var(--metrics-platform-lip-highlight)"
          strokeLinecap="round"
          strokeOpacity="0.56"
          strokeWidth="0.9"
        />
        <path
          d="M35 379L312 485Q321 488 330 485L615 379"
          fill="none"
          stroke="var(--metrics-platform-lower-edge)"
          strokeLinecap="round"
          strokeOpacity="0.9"
          strokeWidth="1.05"
        />
      </g>
      {metrics.map((metric) => (
        <MetricBar {...metric} ids={ids} key={`${metric.tone}-backdrop`} layer="backdrop" />
      ))}
      {metrics.slice(0, -1).map((metric) => (
        <MetricBar {...metric} ids={ids} key={`${metric.tone}-geometry`} layer="geometry" />
      ))}
      {metrics.slice(0, -1).map((metric) => (
        <MetricBar {...metric} ids={ids} key={`${metric.tone}-badge`} layer="badge" />
      ))}
      <MetricBar {...lastMetric} ids={ids} layer="geometry" />
      {metrics.map((metric) => (
        <MetricBar {...metric} ids={ids} key={`${metric.tone}-annotation`} layer="annotation" />
      ))}
      <MetricBar {...lastMetric} ids={ids} layer="badge" />
    </svg>
  );
}

/* ----------------------------- FlowText ---------------------------- */

function FlowGlyph({
  char,
  down,
  index,
  duration,
  stagger,
}: {
  char: string;
  down: boolean;
  index: number;
  duration: number;
  stagger: number;
}) {
  const [glyphs, setGlyphs] = useState([{ char, id: 0 }]);
  const latest = glyphs[glyphs.length - 1];

  if (latest.char !== char) {
    setGlyphs([...glyphs, { char, id: latest.id + 1 }]);
  }

  useEffect(() => {
    if (!latest.id) return;
    const timer = setTimeout(() => setGlyphs([latest]), 375);
    return () => clearTimeout(timer);
  }, [latest]);

  return (
    <span className="relative inline-grid h-[1.18em] shrink-0 overflow-clip leading-[1.18]">
      <span className="invisible col-start-1 row-start-1">{char}</span>
      {glyphs.map((glyph) => {
        const exiting = glyph.id !== latest.id;
        return (
          <span
            style={
              {
                "--glyph-delay": `${Math.min(index, 5) * stagger}ms`,
                "--glyph-duration": `${duration}ms`,
              } as CSSProperties
            }
            className={`absolute inset-0 text-center transition-[translate,opacity,filter] delay-(--glyph-delay) duration-(--glyph-duration) ease-[cubic-bezier(.22,.67,.2,1)] motion-reduce:delay-0 motion-reduce:duration-[1ms] ${
              exiting
                ? `${down ? "translate-y-[64%]" : "-translate-y-[64%]"} opacity-0 blur-[.08em]`
                : glyph.id > 0
                  ? `${down ? "starting:-translate-y-[64%]" : "starting:translate-y-[64%]"} starting:opacity-0 starting:blur-[.08em]`
                  : ""
            }`}
            key={glyph.id}
          >
            {glyph.char}
          </span>
        );
      })}
    </span>
  );
}

const FlowText = memo(function FlowText({
  text,
  value,
  date = false,
  duration = 215,
  stagger = 26,
}: {
  text: string;
  value?: number;
  date?: boolean;
  duration?: number;
  stagger?: number;
}) {
  const resolved = value ?? Number(text.replaceAll(",", ""));
  const [state, setState] = useState({ number: resolved, down: false });

  if (resolved !== state.number) {
    setState({ number: resolved, down: resolved < state.number });
  }

  const width = date
    ? text === "Today"
      ? "w-[2.85em]"
      : text.length === 6
        ? "w-[3.3em]"
        : "w-[2.7em]"
    : "";

  return (
    <span
      className={`inline-flex justify-center whitespace-pre tabular-nums transition-[width] duration-[310ms] ease-out motion-reduce:transition-none ${width}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(text).map((char, index) => (
          <FlowGlyph
            char={char}
            down={state.down}
            index={index}
            duration={duration}
            stagger={stagger}
            key={text.length - index}
          />
        ))}
      </span>
    </span>
  );
});

/* --------------------------- Metrics widget ------------------------ */

function MetricsWidget({
  className,
  defaultProduct = "slack",
  onProductChange,
  style,
}: {
  className?: string;
  defaultProduct?: ProductId;
  onProductChange?: (id: ProductId) => void;
  style?: CSSProperties;
}) {
  const [selected, setSelected] = useState<ProductId>(defaultProduct);
  const product = PRODUCTS.find((item) => item.id === selected) ?? PRODUCTS[0];
  const index = PRODUCTS.findIndex((item) => item.id === product.id);

  return (
    <section
      aria-label="Interactive SaaS performance metrics"
      className={cn(
        "relative isolate overflow-hidden text-[var(--metrics-scene-fg)]",
        "[--metrics-blue-glow-a:#e5e4f3] [--metrics-blue-glow-b:#d8d7ef] [--metrics-blue-glow-c:#c3c1e8] [--metrics-blue-tooltip-bottom:#282466]",
        "[--metrics-control-bg:#f9faf8] [--metrics-control-border:#c9ccca] [--metrics-control-fg:#181a19] [--metrics-control-hover:#ffffff] [--metrics-control-muted:#737775] [--metrics-control-well:#e7e9e7]",
        "[--metrics-green-glow-a:#e1eee3] [--metrics-green-glow-b:#d0e8d5] [--metrics-green-glow-c:#b6ddbf] [--metrics-green-tooltip-bottom:#123d20]",
        "[--metrics-platform-body-bottom:#707475] [--metrics-platform-body-top:#adb1b1] [--metrics-platform-deck-bottom:#202324] [--metrics-platform-deck-outline:#5d6262] [--metrics-platform-deck-top:#343839]",
        "[--metrics-platform-inner:#4a4e4f] [--metrics-platform-inner-outline:#838787] [--metrics-platform-lip-highlight:#c3c6c5] [--metrics-platform-lower-edge:#545859] [--metrics-platform-outline:#f1f2f1]",
        "[--metrics-platform-rim-bottom:#777b7b] [--metrics-platform-rim-mid:#a1a5a4] [--metrics-platform-rim-top:#d4d6d5] [--metrics-platform-top-highlight:#ffffff]",
        "[--metrics-radial:#ffffff] [--metrics-rose-glow-a:#f5e1e7] [--metrics-rose-glow-b:#efcbd6] [--metrics-rose-glow-c:#e8aabe] [--metrics-rose-tooltip-bottom:#59152a] [--metrics-scene-bg:#eceeeb] [--metrics-scene-fg:#171918] [--metrics-yellow-glow-a:#f2ecd9] [--metrics-yellow-glow-b:#eadfb8] [--metrics-yellow-glow-c:#dfca8a] [--metrics-yellow-tooltip-bottom:#514011]",
        "dark:[--metrics-blue-glow-a:#0d0d12] dark:[--metrics-blue-glow-b:#111020] dark:[--metrics-blue-glow-c:#18143b] dark:[--metrics-blue-tooltip-bottom:#24205a]",
        "dark:[--metrics-control-bg:#17191a] dark:[--metrics-control-border:#343738] dark:[--metrics-control-fg:#ffffff] dark:[--metrics-control-hover:#202224] dark:[--metrics-control-muted:#8b8e8d] dark:[--metrics-control-well:#292c2d]",
        "dark:[--metrics-green-glow-a:#0b0e0c] dark:[--metrics-green-glow-b:#0a130d] dark:[--metrics-green-glow-c:#0b2713] dark:[--metrics-green-tooltip-bottom:#11351c]",
        "dark:[--metrics-platform-body-bottom:#252829] dark:[--metrics-platform-body-top:#4e5152] dark:[--metrics-platform-deck-bottom:#0d0f10] dark:[--metrics-platform-deck-outline:#2f3233] dark:[--metrics-platform-deck-top:#17191a]",
        "dark:[--metrics-platform-inner:#111314] dark:[--metrics-platform-inner-outline:#3b3e3f] dark:[--metrics-platform-lip-highlight:#666a6b] dark:[--metrics-platform-lower-edge:#17191a] dark:[--metrics-platform-outline:#85898a]",
        "dark:[--metrics-platform-rim-bottom:#303334] dark:[--metrics-platform-rim-mid:#444748] dark:[--metrics-platform-rim-top:#646768] dark:[--metrics-platform-top-highlight:#a7aaaa]",
        "dark:[--metrics-radial:#313538] dark:[--metrics-rose-glow-a:#120d0f] dark:[--metrics-rose-glow-b:#211016] dark:[--metrics-rose-glow-c:#3f1220] dark:[--metrics-rose-tooltip-bottom:#4a1424] dark:[--metrics-scene-bg:#0b0c0d] dark:[--metrics-scene-fg:#ffffff] dark:[--metrics-yellow-glow-a:#0e0d0a] dark:[--metrics-yellow-glow-b:#171408] dark:[--metrics-yellow-glow-c:#33270a] dark:[--metrics-yellow-tooltip-bottom:#49380e]",
        className,
      )}
      style={{ fontFamily: "var(--font-sf-rounded), ui-rounded, sans-serif", ...style }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_40%,var(--metrics-radial),transparent_42%)] opacity-25 dark:opacity-10" />
      <div className="relative px-2 pb-5 pt-3 sm:px-4 sm:pt-4">
        <div className="relative" id="saas-metrics-panel">
          <p className="sr-only">
            {product.name}: {product.activeUsers} million active users, ${product.mrr} million
            monthly recurring revenue, {product.retention}% retention, and {product.conversion}%
            conversion.
          </p>
          <MetricsScene product={product} />
        </div>
        <div className="relative z-10 mt-3 flex justify-center sm:mt-4">
          <button
            aria-label={`Showing ${product.name}. Show next dataset.`}
            data-cuelume-select=""
            data-cuelume-emphasis="subtle"
            className="group inline-flex h-9 items-center gap-2 rounded-full border border-[var(--metrics-control-border)] py-1 pl-1.5 pr-3 text-xs font-medium text-[var(--metrics-control-fg)] shadow-sm outline-none transition-colors bg-[var(--metrics-control-hover)] focus-visible:ring-2 focus-visible:ring-[var(--metrics-control-fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--metrics-scene-bg)]"
            onClick={() => {
              const next = PRODUCTS[(index + 1) % PRODUCTS.length].id;
              setSelected(next);
              onProductChange?.(next);
            }}
            type="button"
          >
            <span className="grid size-6 place-items-center overflow-hidden rounded-full bg-[var(--metrics-control-well)] p-1">
              <span
                aria-hidden="true"
                className="block size-4 bg-contain bg-center bg-no-repeat"
                data-product-icon={product.id}
                style={{ backgroundImage: `url("${PRODUCT_ICONS[product.id]}")` }}
                key={product.id}
              />
            </span>
            <span className="inline-flex w-[3.5em] justify-center">
              <FlowText text={product.name} value={index} duration={165} stagger={8} />
            </span>
            <svg
              aria-hidden="true"
              className="size-3.5 text-[var(--metrics-control-muted)]"
              viewBox="0 0 16 16"
            >
              <path
                d="m6 3.5 4.5 4.5L6 12.5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export function SaasMetrics3D() {
  return (
    <div className="pointer-events-none [&_button]:pointer-events-auto">
      <MetricsWidget className="w-full" />
    </div>
  );
}

export function SaasMetrics3DPreview() {
  return <SaasMetrics3D />;
}
