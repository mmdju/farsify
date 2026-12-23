import type { ComponentType } from "react";
import ArticleRemotion from "./creating-product-launch-videos-with-remotion";
import ArticleRemotionFa from "./creating-product-launch-videos-with-remotion-fa";
import ArticleVps from "./self-hosting-nextjs-on-a-vps";
import ArticleVpsFa from "./self-hosting-nextjs-on-a-vps-fa";
import ArticleMaestro from "./testing-expo-apps-with-maestro";
import ArticleMaestroFa from "./testing-expo-apps-with-maestro-fa";
import remotionMeta from "./creating-product-launch-videos-with-remotion.json";
import vpsMeta from "./self-hosting-nextjs-on-a-vps.json";
import maestroMeta from "./testing-expo-apps-with-maestro.json";

export type ArticleMeta = {
  title: string;
  slug: string;
  kind: string;
  sections: { id: string; title: string }[];
  cover: string | null;
};

export type FragmentEntry = {
  meta: ArticleMeta;
  description: string;
  Body: ComponentType;
  BodyFa?: ComponentType;
};

export const fragments: Record<string, FragmentEntry> = {
  "creating-product-launch-videos-with-remotion": {
    meta: remotionMeta as ArticleMeta,
    description: "A demo walkthrough for turning a product story into a repeatable Remotion launch video.",
    Body: ArticleRemotion,
    BodyFa: ArticleRemotionFa,
  },
  "self-hosting-nextjs-on-a-vps": {
    meta: vpsMeta as ArticleMeta,
    description: "A practical guide to deploying, securing, and maintaining a Next.js application on your own VPS.",
    Body: ArticleVps,
    BodyFa: ArticleVpsFa,
  },
  "testing-expo-apps-with-maestro": {
    meta: maestroMeta as ArticleMeta,
    description: "A practical setup for fast, reliable mobile UI checks in an Expo app using Maestro.",
    Body: ArticleMaestro,
    BodyFa: ArticleMaestroFa,
  },
};
