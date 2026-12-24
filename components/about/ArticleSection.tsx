import type { AboutSection } from "./about.types";

/** Heading in the left column (sticky on desktop), readable text column on the right. */
export function ArticleSection({ section }: { section: AboutSection }) {
  return (
    <section className="grid gap-4 border-t border-[var(--color-border)] py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
      <h2 className="text-balance text-2xl font-semibold leading-snug text-[var(--color-temple-name)] sm:text-3xl lg:sticky lg:top-52 lg:col-span-4 lg:self-start">
        {section.title}
      </h2>
      <div className="max-w-[70ch] space-y-5 text-lg leading-8 lg:col-span-8">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
        {section.items?.map((item) => (
          <div key={item.title} className="not-first:pt-3">
            <h3 className="text-xl font-semibold leading-snug text-[var(--color-temple-maroon)]">
              {item.title}
            </h3>
            <p className="mt-2">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
