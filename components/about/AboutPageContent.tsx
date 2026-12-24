"use client";

import Image from "next/image";

import { useLanguage } from "@/src/i18n/LanguageProvider";

import { aboutContent } from "./about.data";
import { AboutPageShell } from "./AboutPageShell";
import { ArticleSection } from "./ArticleSection";
import { StudySections } from "./StudySections";
import { templeOverview, templeStudy } from "./temple-study.data";

export function AboutPageContent() {
  const { language } = useLanguage();
  const content = aboutContent[language];

  return (
    <AboutPageShell language={language} title={content.title} intro={content.intro}>
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="relative aspect-[4/3] sm:aspect-[2/1]">
          <Image
            src="/images/homepage/mandir-view.png"
            alt={content.title}
            fill
            preload
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="grid gap-x-10 gap-y-4 py-8 sm:grid-cols-3 lg:py-10">
          {content.highlights.map((item) => (
            <div key={item.label}>
              <dt className="text-base text-[var(--color-secondary-text)]">{item.label}</dt>
              <dd className="mt-1 text-xl font-semibold leading-snug text-[var(--color-temple-name)]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <StudySections sections={templeOverview[language]} />

        {content.sections.map((section) => (
          <ArticleSection key={section.title} section={section} />
        ))}

        <StudySections sections={templeStudy[language]} />
      </div>
    </AboutPageShell>
  );
}
