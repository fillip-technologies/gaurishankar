export type AboutSection = {
  title: string;
  paragraphs: string[];
};

export type AboutHighlight = {
  label: string;
  value: string;
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: AboutHighlight[];
  sections: AboutSection[];
};
