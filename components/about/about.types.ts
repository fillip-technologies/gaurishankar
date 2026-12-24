export type AboutSection = {
  title: string;
  paragraphs: string[];
  /** Titled points shown under the paragraphs. */
  items?: { title: string; text: string }[];
};

export type AboutHighlight = {
  label: string;
  value: string;
};

export type HistoryContent = {
  title: string;
  intro: string;
  imageAlt: string;
  sourceLabel: string;
  source: string;
  sections: AboutSection[];
};

export type AboutContent = {
  title: string;
  intro: string;
  highlights: AboutHighlight[];
  sections: AboutSection[];
};
