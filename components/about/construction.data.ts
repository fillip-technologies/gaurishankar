const IMAGE_ROOT = "/images/construction";

type Text = Record<"en" | "hi", string>;

export type ConstructionImage = {
  src: string;
  title: Text;
  caption: Text;
};

export const heroImage: ConstructionImage = {
  src: `${IMAGE_ROOT}/front-view.webp`,
  title: { en: "Front view", hi: "सामने का दृश्य" },
  caption: {
    en: "The main shikhar rises behind the entrance pavilion, with a smaller shikhar on either side.",
    hi: "प्रवेश मंडप के पीछे मुख्य शिखर और उसके दोनों ओर एक-एक छोटा शिखर।",
  },
};

export const viewImages: ConstructionImage[] = [
  {
    src: `${IMAGE_ROOT}/corner-view.webp`,
    title: { en: "From the corner", hi: "कोने से दृश्य" },
    caption: {
      en: "Stepped roofs cover the two halls in front of the main shikhar.",
      hi: "मुख्य शिखर के आगे दोनों मंडपों पर सीढ़ीदार छतें हैं।",
    },
  },
  {
    src: `${IMAGE_ROOT}/side-view.webp`,
    title: { en: "From the side", hi: "बगल से दृश्य" },
    caption: {
      en: "An open, pillared verandah runs along the sanctum walls.",
      hi: "गर्भगृह की दीवारों के साथ खंभों वाला खुला बरामदा है।",
    },
  },
  {
    src: `${IMAGE_ROOT}/verandah.webp`,
    title: { en: "The verandah", hi: "बरामदा" },
    caption: {
      en: "Carved pillars carry a deep sloping eave around the building.",
      hi: "नक्काशीदार खंभों पर टिका चौड़ा, ढलवाँ छज्जा।",
    },
  },
  {
    src: `${IMAGE_ROOT}/sanctum-wall.webp`,
    title: { en: "The sanctum wall", hi: "गर्भगृह की दीवार" },
    caption: {
      en: "Bands of floral carving cover the outer wall from base to cornice.",
      hi: "बाहरी दीवार पर नीचे से ऊपर तक बेल-बूटों की नक्काशी।",
    },
  },
  {
    src: `${IMAGE_ROOT}/mandapa.webp`,
    title: { en: "Inside the mandapa", hi: "मंडप के भीतर" },
    caption: {
      en: "Carved ceilings above the hall that leads to the sanctum door.",
      hi: "गर्भगृह के द्वार तक जाने वाले मंडप की नक्काशीदार छत।",
    },
  },
  {
    src: `${IMAGE_ROOT}/nandi-sanctum.webp`,
    title: { en: "Nandi before the sanctum", hi: "गर्भगृह के सामने नंदी" },
    caption: {
      en: "Nandi sits at the entrance, facing the sanctum.",
      hi: "प्रवेश पर विराजमान नंदी, गर्भगृह की ओर मुख किए हुए।",
    },
  },
];

export const shrineImages: { src: string; name: Text }[] = [
  { src: `${IMAGE_ROOT}/shrine-ganesha.webp`, name: { en: "Ganesh ji", hi: "गणेश जी" } },
  { src: `${IMAGE_ROOT}/shrine-durga.webp`, name: { en: "Maa Durga", hi: "माँ दुर्गा" } },
  { src: `${IMAGE_ROOT}/shrine-ram.webp`, name: { en: "Ram Darbar", hi: "राम दरबार" } },
  { src: `${IMAGE_ROOT}/shrine-hanuman.webp`, name: { en: "Hanuman ji", hi: "हनुमान जी" } },
];

export const elevation = {
  image: `${IMAGE_ROOT}/elevation-drawing.webp`,
  pdf: `${IMAGE_ROOT}/side-elevation.pdf`,
};

export const constructionContent = {
  en: {
    title: "Mandir Construction",
    intro: "The temple design in white, with three shikhars, open halls and carved walls",
    note: "These are computer-generated views of the design. The finished temple may differ.",
    heightTitle: "How tall it will stand",
    heightText:
      "In the side elevation, the kalash on the main shikhar is 60 feet above the ground. The flag above it reaches 72 feet 9 inches.",
    kalash: "Kalash",
    kalashHeight: "60 ft",
    flag: "Flag",
    flagHeight: "72 ft 9 in",
    drawingAlt: "Side elevation drawing of the temple, showing the main shikhar, a side shikhar and two halls",
    openDrawing: "Open the drawing (PDF)",
    viewsTitle: "Walk through the design",
    shrinesTitle: "Shrines around the sanctum",
    shrinesText: "The design places these deities in carved niches and alcoves around the temple.",
    donateTitle: "Support the mandir",
    donateButton: "Donate",
    enlarge: "Enlarge",
    close: "Close",
    previous: "Previous view",
    next: "Next view",
  },
  hi: {
    title: "मंदिर निर्माण",
    intro: "तीन शिखरों, खुले मंडपों और नक्काशीदार दीवारों वाला मंदिर का श्वेत डिज़ाइन",
    note: "ये डिज़ाइन के कंप्यूटर से बने दृश्य हैं। बना हुआ मंदिर इनसे कुछ अलग हो सकता है।",
    heightTitle: "मंदिर की ऊँचाई",
    heightText:
      "रेखाचित्र के अनुसार मुख्य शिखर का कलश ज़मीन से 60 फ़ुट ऊपर है। उसके ऊपर का ध्वज 72 फ़ुट 9 इंच तक पहुँचता है।",
    kalash: "कलश",
    kalashHeight: "60 फ़ुट",
    flag: "ध्वज",
    flagHeight: "72 फ़ुट 9 इंच",
    drawingAlt: "मंदिर का बगल से बना रेखाचित्र, जिसमें मुख्य शिखर, एक छोटा शिखर और दो मंडप दिखते हैं",
    openDrawing: "रेखाचित्र खोलें (PDF)",
    viewsTitle: "डिज़ाइन के दृश्य",
    shrinesTitle: "गर्भगृह के आसपास के देवस्थान",
    shrinesText: "डिज़ाइन में ये देव-प्रतिमाएँ मंदिर के चारों ओर नक्काशीदार आलों में विराजमान हैं।",
    donateTitle: "मंदिर को सहयोग दें",
    donateButton: "दान करें",
    enlarge: "बड़ा देखें",
    close: "बंद करें",
    previous: "पिछला दृश्य",
    next: "अगला दृश्य",
  },
} as const;
