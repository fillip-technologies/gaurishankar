"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { themeCssVariables } from "@/src/constants/theme";
import type { Language } from "@/src/i18n/translations";

const pages = [
  { href: "/about", en: "About Mandir", hi: "मंदिर परिचय" },
  { href: "/about/history", en: "Our History", hi: "हमारा इतिहास" },
  { href: "/about/construction", en: "Mandir Construction", hi: "मंदिर निर्माण" },
];

type AboutPageShellProps = {
  language: Language;
  title: string;
  intro: string;
  children: ReactNode;
};

export function AboutPageShell({ language, title, intro, children }: AboutPageShellProps) {
  const pathname = usePathname();

  return (
    <div
      className="bg-[var(--color-warm-ivory)] pt-48 text-[var(--color-primary-text)] lg:pt-52"
      style={themeCssVariables}
      // Content is already bilingual; keep the DOM dictionary translator off it.
      data-no-translate
      lang={language}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <nav
          aria-label={language === "hi" ? "मंदिर के बारे में" : "About the temple"}
          className="border-b border-[var(--color-border)]"
        >
          <ul className="flex gap-6 overflow-x-auto sm:gap-9">
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={pathname === page.href ? "page" : undefined}
                  className="block whitespace-nowrap border-b-2 border-transparent py-3 text-base text-[var(--color-secondary-text)] hover:text-[var(--color-temple-maroon)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-warm-saffron)] aria-[current=page]:border-[var(--color-temple-maroon)] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--color-temple-maroon)]"
                >
                  {page[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <header className="grid gap-4 py-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-14">
          <h1 className="text-balance text-4xl font-semibold leading-[1.12] text-[var(--color-temple-maroon)] sm:text-5xl lg:col-span-7 lg:text-6xl">
            {title}
          </h1>
          <p className="max-w-[46ch] text-lg leading-8 text-[var(--color-secondary-text)] lg:col-span-5">
            {intro}
          </p>
        </header>
      </div>
      {children}
    </div>
  );
}
