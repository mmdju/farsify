"use client";
import { Paragraph } from "@/components/Paragraph";
import Image from "next/image";
import { aboutImages } from "@/constants/about";
import { useI18n } from "@/i18n/context";

export default function About() {
  const { t } = useI18n();
  return (
    <div>
      <div className="my-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {aboutImages.map((image, index) => (
          <div
            key={image}
            className="anim-fade-slide"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Image
              src={image}
              width={200}
              height={400}
              loading={index < 2 ? "eager" : "lazy"}
              alt={t.about.imageAlts[index] ?? t.about.heading}
              className={`block h-40 w-full rounded-lg object-cover shadow-lg transition duration-200 hover:rotate-0 md:h-60 ${
                index % 2 === 0 ? "rotate-3" : "-rotate-3"
              }`}
            />
          </div>
        ))}
      </div>

      <div className="mt-8 max-w-3xl">
        {t.about.paragraphs.map((paragraph, index) => (
          <Paragraph key={index} className={index === 0 ? "" : "mt-4"}>
            {paragraph}
          </Paragraph>
        ))}
      </div>
    </div>
  );
}
