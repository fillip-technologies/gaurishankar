import { Mail, Phone } from "lucide-react";
import Image from "next/image";

import { themeCssVariables } from "@/src/constants/theme";

import { priestProfiles } from "./priest.data";
import type { PriestProfile } from "./priest.types";

const ARCH_CLIP_ID = "priest-arch";

// Cusped mandap arch in a 0-1 box. It stays shallow in the middle so that it
// never cuts into the hair: the photos have very little space above the head.
const ARCH_PATH =
  "M0 1 V.24 C0 .17 .04 .13 .1 .15 C.1 .08 .17 .04 .24 .07 C.28 .02 .42 .03 .5 0 C.58 .03 .72 .02 .76 .07 C.83 .04 .9 .08 .9 .15 C.96 .13 1 .17 1 .24 V1";

function ArchPortrait({
  priest,
  sizes,
  preload = false,
}: {
  priest: PriestProfile;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <div className="relative px-3 pt-3 sm:px-4 sm:pt-4">
      <svg
        className="absolute inset-0 size-full overflow-visible text-[var(--color-accent-gold)]"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={ARCH_PATH}
          stroke="currentColor"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div
        className="relative aspect-square"
        style={{ clipPath: `url(#${ARCH_CLIP_ID})` }}
      >
        <Image
          src={priest.photoSrc}
          alt={priest.photoAlt}
          fill
          preload={preload}
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function ContactLinks({
  priest,
  onMaroon = false,
}: {
  priest: PriestProfile;
  onMaroon?: boolean;
}) {
  return (
    <div className="mt-6 flex flex-col items-start gap-3">
      <a
        href={`tel:${priest.contactNumber.replace(/\s/g, "")}`}
        className={`inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 text-lg font-semibold lining-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-gold)] ${
          onMaroon
            ? "bg-[var(--color-warm-ivory)] text-[var(--color-temple-maroon)] hover:bg-[var(--color-alert-icon)]"
            : "bg-[var(--color-temple-maroon)] text-white hover:bg-[var(--color-temple-name)]"
        }`}
      >
        <Phone aria-hidden="true" size={20} className="shrink-0" />
        {priest.contactNumber}
      </a>
      {priest.email ? (
        <a
          href={`mailto:${priest.email}`}
          className={`inline-flex min-h-11 items-center gap-3 text-base lining-nums underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-gold)] sm:text-lg ${
            onMaroon ? "text-white" : "text-[var(--color-primary-text)]"
          }`}
        >
          <Mail aria-hidden="true" size={20} className="shrink-0" />
          <span className="break-all">{priest.email}</span>
        </a>
      ) : null}
    </div>
  );
}

export function PriestDirectory() {
  const headPriest = priestProfiles.find((priest) => priest.isHeadPriest);
  const otherPriests = priestProfiles.filter((priest) => priest !== headPriest);

  return (
    <section
      className="bg-[var(--color-warm-ivory)] font-[var(--font-cormorant),serif] text-[var(--color-primary-text)]"
      style={themeCssVariables}
      aria-labelledby="priest-directory-title"
    >
      <svg className="absolute size-0" aria-hidden="true">
        <defs>
          <clipPath id={ARCH_CLIP_ID} clipPathUnits="objectBoundingBox">
            <path d={`${ARCH_PATH} Z`} />
          </clipPath>
        </defs>
      </svg>

      <div className="bg-[var(--color-temple-maroon)] pt-52 text-white sm:pt-60">
        <div className="mx-auto grid w-full max-w-[1200px] gap-x-10 px-5 sm:px-8 md:grid-cols-[1fr_minmax(0,1fr)] md:grid-rows-[auto_1fr] lg:gap-x-16 lg:grid-cols-[1fr_minmax(0,540px)]">
          <div>
            <h1
              id="priest-directory-title"
              className="text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl"
            >
              Our Priests
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-soft-cream)]">
              Meet the priests serving Shri GauriShankar Temple with
              daily puja, aarti, sankalp, seva, and devotee guidance.
            </p>
          </div>

          {headPriest ? (
            <>
              <div className="mx-auto mt-10 w-full max-w-[540px] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:self-end">
                <ArchPortrait
                  priest={headPriest}
                  sizes="(min-width: 1024px) 510px, (min-width: 768px) 45vw, 90vw"
                  preload
                />
              </div>
              <div className="py-10 md:self-end lg:pb-14">
                <h2 className="text-4xl font-semibold leading-tight text-[var(--color-alert-icon)] lg:text-5xl">
                  {headPriest.fullName}
                </h2>
                <p className="mt-2 text-xl font-semibold">
                  {headPriest.designation}
                </p>
                <p className="mt-4 max-w-md text-lg leading-8 text-[var(--color-soft-cream)]">
                  {headPriest.introduction}
                </p>
                <ContactLinks priest={headPriest} onMaroon />
              </div>
            </>
          ) : null}
        </div>
      </div>

      <ul className="mx-auto grid w-full max-w-[1200px] gap-x-16 gap-y-16 px-5 py-16 sm:px-8 md:grid-cols-2 lg:gap-x-28 lg:py-24">
        {otherPriests.map((priest) => (
          <li key={priest.id} className="mx-auto w-full max-w-[460px]">
            <div className="border-b-2 border-[var(--color-accent-gold)]">
              <ArchPortrait
                priest={priest}
                sizes="(min-width: 768px) 430px, 90vw"
              />
            </div>
            <h2 className="mt-7 text-3xl font-semibold leading-tight text-[var(--color-temple-name)] lg:text-4xl">
              {priest.fullName}
            </h2>
            <p className="mt-2 text-lg font-semibold text-[var(--color-temple-maroon)]">
              {priest.designation}
            </p>
            <p className="mt-3 text-lg leading-8 text-[var(--color-secondary-text)]">
              {priest.introduction}
            </p>
            <ContactLinks priest={priest} />
          </li>
        ))}
      </ul>
    </section>
  );
}
