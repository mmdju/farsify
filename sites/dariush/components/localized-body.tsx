"use client";

import { useLanguage } from "@/components/language-provider";
import { fragments } from "@/content/fragments";
import SanadArticle from "@/content/work/sanad";
import SanadArticleFa from "@/content/work/sanad-fa";

export function LocalizedBody({ slug }: { slug: string }) {
  const { isFa } = useLanguage();
  const entry = fragments[slug];
  if (!entry) return null;
  const Body = isFa && entry.BodyFa ? entry.BodyFa : entry.Body;
  return <Body />;
}

export function LocalizedSanad() {
  const { isFa } = useLanguage();
  const Body = isFa ? SanadArticleFa : SanadArticle;
  return <Body />;
}
