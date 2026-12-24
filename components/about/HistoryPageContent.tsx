"use client";

import Image from "next/image";

import { useLanguage } from "@/src/i18n/LanguageProvider";

import { AboutPageShell } from "./AboutPageShell";
import { ArticleSection } from "./ArticleSection";
import { historyContent } from "./history.data";

export function HistoryPageContent() {
  const { language } = useLanguage();
  const content = historyContent[language];

  return (
    <AboutPageShell language={language} title={content.title} intro={content.intro}>
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="relative mb-6 aspect-[4/3] bg-[var(--color-temple-name)] sm:aspect-[1280/577] lg:mb-10">
          <Image
            src="/images/gallery/2.jpeg"
            alt={content.imageAlt}
            fill
            preload
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover object-[65%_50%]"
          />
        </div>

        {content.sections.map((section) => (
          <ArticleSection key={section.title} section={section} />
        ))}

        <p className="border-t border-[var(--color-border)] pt-6 text-base leading-7 text-[var(--color-secondary-text)]">
          {content.sourceLabel}: {content.source}
        </p>
      </div>
    </AboutPageShell>
  );
}
