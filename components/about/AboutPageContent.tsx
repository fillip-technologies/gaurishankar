"use client";

import Image from "next/image";

import { themeCssVariables } from "@/src/constants/theme";
import { useLanguage } from "@/src/i18n/LanguageProvider";

import { aboutContent } from "./about.data";
import type { AboutSection } from "./about.types";

const cardClassName =
  "border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] p-6 shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)] sm:p-8";

type SectionBlockProps = {
  section: AboutSection;
  index: number;
  className?: string;
  bodyClassName?: string;
};

function SectionBlock({ section, index, className = "", bodyClassName = "" }: SectionBlockProps) {
  return (
    <section className={className} aria-labelledby={`about-section-${index}`}>
      <h2
        id={`about-section-${index}`}
        className="flex items-baseline gap-3 font-[var(--font-cormorant),serif] text-3xl font-semibold text-[var(--color-temple-name)]"
      >
        <span className="text-lg text-[var(--color-warm-saffron)]">{index + 1}.</span>
        {section.title}
      </h2>
      <div className="mt-3 h-px w-16 bg-[var(--color-accent-gold)]" aria-hidden="true" />
      <div className={bodyClassName}>
        {section.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 32)}
            className="mt-4 break-inside-avoid text-base leading-8 text-[var(--color-secondary-text)]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export function AboutPageContent() {
  const { language } = useLanguage();
  const content = aboutContent[language];
  const [firstSection, ...otherSections] = content.sections;
  const lastSection = otherSections.at(-1);
  const middleSections = otherSections.slice(0, -1);

  return (
    <main
      className="relative overflow-hidden bg-[var(--color-warm-ivory)] pt-48 pb-16 text-[var(--color-primary-text)] sm:pt-52 sm:pb-20 lg:pt-60 lg:pb-24"
      style={themeCssVariables}
      // Content is already bilingual; keep the DOM dictionary translator off it.
      data-no-translate
      lang={language}
    >
      <div
        className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_center,var(--color-accent-gold)_1px,transparent_1.4px)] [background-size:30px_30px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <header className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-warm-saffron)]">
            {content.eyebrow}
          </p>
          <h1 className="mt-4 font-[var(--font-cormorant),serif] text-4xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--color-secondary-text)]">
            {content.intro}
          </p>
        </header>

        {/* Image beside the first section: both columns end together, no empty space. */}
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-stretch">
          <div className="relative aspect-[4/3] overflow-hidden border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_14%,transparent)] lg:aspect-auto lg:min-h-[440px]">
            <Image
              src="/images/homepage/mandir-view.png"
              alt={content.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            {firstSection ? <SectionBlock section={firstSection} index={0} /> : null}
            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {content.highlights.map((item) => (
                <div
                  key={item.label}
                  className="border border-[color-mix(in_srgb,var(--color-accent-gold)_38%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] px-4 py-3"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-warm-saffron)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-[var(--font-cormorant),serif] text-lg font-semibold leading-snug text-[var(--color-temple-name)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Shorter sections side by side as cards. */}
        {middleSections.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {middleSections.map((section, i) => (
              <SectionBlock
                key={section.title}
                section={section}
                index={i + 1}
                className={cardClassName}
              />
            ))}
          </div>
        ) : null}

        {/* Longest section full width, text in two columns on large screens. */}
        {lastSection ? (
          <SectionBlock
            section={lastSection}
            index={content.sections.length - 1}
            className={`mt-6 ${cardClassName}`}
            bodyClassName="lg:columns-2 lg:gap-10"
          />
        ) : null}
      </div>
    </main>
  );
}
