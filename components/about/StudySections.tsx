import type { StudySection } from "./temple-study.data";

function StudyLine({ line }: { line: string }) {
  if (!line.startsWith("• ")) {
    return <p>{line}</p>;
  }

  const text = line.slice(2);
  const labelEnd = text.indexOf(": ") + 1;

  return (
    <div className="ml-5 list-item list-disc marker:text-[var(--color-temple-maroon)]">
      {labelEnd > 0 ? (
        <strong className="font-semibold text-[var(--color-temple-maroon)]">
          {text.slice(0, labelEnd)}
        </strong>
      ) : null}
      {text.slice(labelEnd)}
    </div>
  );
}

/** Same two-column rhythm as ArticleSection, for the text supplied by the temple. */
export function StudySections({ sections }: { sections: StudySection[] }) {
  return (
    <div>
      {sections.map((section) => (
        <section
          key={section.title ?? section.lines[0]}
          className="grid gap-4 border-t border-[var(--color-border)] py-10 lg:grid-cols-12 lg:gap-10 lg:py-14"
        >
          {section.title ? (
            <h2 className="text-balance text-2xl font-semibold leading-snug text-[var(--color-temple-name)] sm:text-3xl lg:sticky lg:top-52 lg:col-span-4 lg:self-start">
              {section.title}
            </h2>
          ) : null}
          <div
            className={`max-w-[70ch] space-y-5 text-lg leading-8 lining-nums lg:col-span-8 ${
              section.title ? "" : "lg:col-start-5"
            }`}
          >
            {section.lines.map((line) => (
              <StudyLine key={line} line={line} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
