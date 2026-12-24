"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

import { themeCssVariables } from "@/src/constants/theme";
import { useLanguage } from "@/src/i18n/LanguageProvider";

import { mandirConstructionContent } from "./mandir-construction.data";
import { DRAWING_RISE, FINISHED_RISE, RisingMandir } from "./RisingMandir";

const middle = ([from, to]: number[]) => (from + to) / 2;

// Where to scroll to when a stage is chosen from the list
const STAGE_POSITIONS = [0, (DRAWING_RISE[1] + FINISHED_RISE[0]) / 2, 1];

/** The section stays pinned while the visitor scrolls, and the new mandir rises from the ground. */
export function MandirConstruction() {
  const { language } = useLanguage();
  const text = mandirConstructionContent[language];
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActiveStage(value >= middle(FINISHED_RISE) ? 2 : value >= middle(DRAWING_RISE) ? 1 : 0);
  });

  const showStage = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const start = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: start + distance * STAGE_POSITIONS[index],
      behavior: isReduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[320vh] bg-[var(--color-warm-ivory)] text-[var(--color-primary-text)]"
      style={themeCssVariables}
      aria-labelledby="mandir-construction-title"
      // Content is already bilingual; keep the DOM dictionary translator off it.
      data-no-translate
      lang={language}
    >
      {/* Top padding clears the fixed site header. On phones the text goes above the picture,
          because the floating buttons cover the bottom corners while this is pinned. */}
      <div className="sticky top-0 flex h-svh flex-col-reverse pt-[172px] lg:flex-row-reverse">
        <div className="min-h-0 flex-1 lg:aspect-[7200/5091] lg:h-full lg:max-w-[62%] lg:flex-none">
          <RisingMandir progress={scrollYProgress} alts={text.stages.map((stage) => stage.alt)} marks={text} />
        </div>

        <div className="flex shrink-0 flex-col justify-center px-5 py-4 sm:px-8 lg:min-w-0 lg:flex-1 lg:shrink lg:py-6 lg:pl-20 xl:pl-24 xl:pr-10">
          <h2
            id="mandir-construction-title"
            className="text-balance text-2xl font-semibold leading-[1.12] text-[var(--color-temple-maroon)] sm:text-4xl xl:text-5xl"
          >
            {text.title}
          </h2>

          <ol className="mt-3 lg:mt-6">
            {text.stages.map((stage, index) => {
              const isActive = index === activeStage;

              return (
                <li
                  key={stage.title}
                  aria-current={isActive ? "step" : undefined}
                  // Phones have room for the current stage only
                  className={`border-l-4 pl-4 transition-colors duration-300 lg:block lg:py-2 ${
                    isActive ? "border-[var(--color-accent-gold)]" : "hidden border-[var(--color-border)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => showStage(index)}
                    className={`cursor-pointer text-left text-lg font-semibold leading-7 hover:text-[var(--color-temple-maroon)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-temple-maroon)] xl:text-xl ${
                      isActive ? "text-[var(--color-temple-name)]" : "text-[var(--color-secondary-text)]"
                    }`}
                  >
                    {stage.title}
                  </button>
                  {/* Every text keeps its space, so the list does not jump between stages. */}
                  <p
                    className={`min-h-12 max-w-[44ch] text-base leading-6 transition-opacity duration-300 lg:min-h-0 ${
                      isActive ? "" : "lg:opacity-55"
                    }`}
                  >
                    {stage.text}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
            <Link
              href="/donate"
              className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-[var(--color-temple-maroon)] px-7 text-base font-semibold text-[var(--color-white)] hover:bg-[var(--color-temple-name)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-temple-maroon)] xl:text-lg"
            >
              {text.donate}
            </Link>
            <Link
              href="/about/construction"
              className="whitespace-nowrap py-1 text-base font-semibold text-[var(--color-temple-maroon)] underline decoration-[var(--color-accent-gold)] decoration-2 underline-offset-[6px] hover:decoration-[var(--color-temple-maroon)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-warm-saffron)] xl:text-lg"
            >
              {text.details}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
