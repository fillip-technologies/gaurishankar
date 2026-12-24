"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/src/i18n/LanguageProvider";

import { AboutPageShell } from "./AboutPageShell";
import {
  constructionContent,
  elevation,
  heroImage,
  shrineImages,
  viewImages,
} from "./construction.data";

const allViews = [heroImage, ...viewImages];

const viewerButton =
  "grid size-11 place-items-center rounded-full bg-[var(--color-warm-ivory)] text-[var(--color-temple-maroon)] hover:bg-[var(--color-alert-icon)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-alert-icon)]";

export function ConstructionPageContent() {
  const { language } = useLanguage();
  const text = constructionContent[language];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeView = activeIndex === null ? null : allViews[activeIndex];
  const isViewerOpen = activeIndex !== null;

  useEffect(() => {
    if (!isViewerOpen) {
      return;
    }

    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isViewerOpen]);

  const step = (offset: number) =>
    setActiveIndex((index) =>
      index === null ? null : (index + offset + allViews.length) % allViews.length,
    );

  return (
    <AboutPageShell language={language} title={text.title} intro={text.intro}>
      <figure>
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`${text.enlarge}: ${heroImage.title[language]}`}
          className="relative block aspect-[4/3] w-full cursor-zoom-in focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[var(--color-temple-maroon)] sm:aspect-[7200/5091]"
        >
          <Image
            src={heroImage.src}
            alt={heroImage.caption[language]}
            fill
            preload
            sizes="100vw"
            className="object-cover object-top"
          />
        </button>
        <figcaption className="mx-auto w-full max-w-[1280px] px-5 pt-4 text-base leading-7 text-[var(--color-secondary-text)] sm:px-8">
          {heroImage.caption[language]} {text.note}
        </figcaption>
      </figure>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <section
          aria-labelledby="construction-height"
          className="grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:py-24"
        >
          <div className="lg:col-span-4">
            <h2
              id="construction-height"
              className="text-balance text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl"
            >
              {text.heightTitle}
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-8">{text.heightText}</p>
            <a
              href={elevation.pdf}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block py-1 text-lg font-semibold text-[var(--color-temple-maroon)] underline decoration-[var(--color-accent-gold)] decoration-2 underline-offset-[6px] hover:decoration-[var(--color-temple-maroon)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-warm-saffron)]"
            >
              {text.openDrawing}
            </a>
          </div>

          {/* The crop spans 833 drawing units; the flag, kalash and ground sit at 6, 150 and 831. */}
          <div className="relative pl-24 sm:pl-44 lg:col-span-8">
            <div className="relative aspect-[685/833]">
              <Image
                src={elevation.image}
                alt={text.drawingAlt}
                fill
                sizes="(min-width: 1024px) 640px, 80vw"
                className="object-contain"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 text-[var(--color-temple-maroon)]" aria-hidden="true">
              <HeightMark label={text.flag} value={text.flagHeight} top="0.7%" width="50%" />
              <HeightMark label={text.kalash} value={text.kalashHeight} top="18%" width="52%" />
              <div className="absolute inset-x-0 top-[99.7%] border-t-2 border-current" />
            </div>
          </div>
        </section>

        <section aria-labelledby="construction-views" className="border-t border-[var(--color-border)] py-16 lg:py-24">
          <h2
            id="construction-views"
            className="text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl"
          >
            {text.viewsTitle}
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {viewImages.map((view, index) => (
              <figure key={view.src}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index + 1)}
                  aria-label={`${text.enlarge}: ${view.title[language]}`}
                  className="relative block aspect-[7200/5091] w-full cursor-zoom-in bg-[var(--color-border)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-temple-maroon)]"
                >
                  <Image
                    src={view.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </button>
                <figcaption className="mt-4">
                  <h3 className="text-xl font-semibold text-[var(--color-temple-name)]">
                    {view.title[language]}
                  </h3>
                  <p className="mt-1 text-base leading-7 text-[var(--color-secondary-text)]">
                    {view.caption[language]}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      <section aria-labelledby="construction-shrines" className="bg-[var(--color-soft-cream)] py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <h2
            id="construction-shrines"
            className="text-balance text-3xl font-semibold leading-tight text-[var(--color-temple-name)] sm:text-4xl"
          >
            {text.shrinesTitle}
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg leading-8">{text.shrinesText}</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {shrineImages.map((shrine) => (
              <li key={shrine.src}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
                  <Image
                    src={shrine.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 290px, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-center text-xl font-semibold text-[var(--color-temple-name)]">
                  {shrine.name[language]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-6 px-5 py-14 sm:px-8">
        <h2 className="text-3xl font-semibold text-[var(--color-temple-name)]">{text.donateTitle}</h2>
        <Link
          href="/donate"
          className="inline-flex h-12 items-center rounded-full bg-[var(--color-temple-maroon)] px-8 text-lg font-semibold text-[var(--color-white)] hover:bg-[var(--color-temple-name)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-temple-maroon)]"
        >
          {text.donateButton}
        </Link>
      </div>

      {activeView ? (
        <dialog
          ref={dialogRef}
          onClose={() => setActiveIndex(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              event.currentTarget.close();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "ArrowRight") step(1);
          }}
          aria-label={activeView.title[language]}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#241510] text-[var(--color-warm-ivory)]"
        >
          <div className="flex h-full flex-col">
            <div className="relative min-h-0 flex-1">
              <Image
                key={activeView.src}
                src={activeView.src}
                alt={activeView.caption[language]}
                fill
                loading="eager"
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
              <div aria-live="polite">
                <p className="text-lg font-semibold">{activeView.title[language]}</p>
                <p className="hidden text-base sm:block">{activeView.caption[language]}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label={text.previous} className={viewerButton}>
                  <ChevronLeft aria-hidden="true" size={22} />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={text.next} className={viewerButton}>
                  <ChevronRight aria-hidden="true" size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label={text.close}
                  className={viewerButton}
                >
                  <X aria-hidden="true" size={22} />
                </button>
              </div>
            </div>
          </div>
        </dialog>
      ) : null}
    </AboutPageShell>
  );
}

type HeightMarkProps = {
  label: string;
  value: string;
  top: string;
  width: string;
};

function HeightMark({ label, value, top, width }: HeightMarkProps) {
  return (
    <div className="absolute left-0 border-t-2 border-current pt-1" style={{ top, width }}>
      <span className="block text-sm leading-5 sm:text-base sm:leading-6">{label}</span>
      <span className="block whitespace-nowrap text-base font-semibold leading-5 sm:text-3xl sm:leading-9">{value}</span>
    </div>
  );
}
