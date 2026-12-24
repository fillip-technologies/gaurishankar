import { templeAddress, templeMapHref } from "@/components/contact/contact.data";
import { donateBankDetails, donateContact, donateUpiDetails } from "@/components/donate/donate.data";
import { templeTimings } from "@/components/home/TimingsSnapshot/timings.data";
import { upcomingEvents } from "@/components/home/UpcomingEvents/upcoming-events.data";
import { priestProfiles } from "@/components/priest/priest.data";
import { committeeMembers, sevaRates } from "@/components/trust-seva/trust-seva.data";
import { englishToHindi, type Language } from "@/src/i18n/translations";

// Nandi answers only from the same data the website pages use, so a change there changes the answer too.

export type NandiLink = { label: string; href: string };
export type NandiReply = { text: string; links: NandiLink[] };

type Topic = {
  id: string;
  /** Words that point clearly to this topic. Longer words also match their endings ("donat" matches "donation"). */
  strong: string[];
  /** Words that only hint at this topic. */
  weak?: string[];
  answer: (language: Language, words: string[]) => NandiReply;
};

const pick = (language: Language, en: string, hi: string) => (language === "hi" ? hi : en);
const local = (language: Language, text: string) => (language === "hi" ? (englishToHindi[text] ?? text) : text);
const list = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

const callLink = (language: Language): NandiLink => ({
  label: pick(language, "Call the temple", "मंदिर को फ़ोन करें"),
  href: donateContact.phoneHref,
});

/** Lower-cases and splits a question, keeping Hindi vowel signs attached to their letters. */
const toWords = (text: string) => text.toLowerCase().normalize("NFC").match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

const wordMatches = (word: string, keyword: string) =>
  keyword.length >= 4 || /[\u0900-\u097F]/.test(keyword) ? word.startsWith(keyword) : word === keyword;

const hasKeyword = (words: string[], keyword: string) => {
  const parts = toWords(keyword);
  return words.some((_, start) => parts.every((part, i) => wordMatches(words[start + i] ?? "", part)));
};

const countKeywords = (words: string[], keywords: string[] = []) =>
  keywords.filter((keyword) => hasKeyword(words, keyword)).length;

/** Everyday words for each seva, matched against the names in the rate list. */
const sevaWords: { inName: string; words: string[] }[] = [
  { inName: "Dekha-Dekhi", words: ["dekha dekhi", "देखा देखी"] },
  { inName: "Cheka", words: ["cheka", "chheka", "engagement", "sagai", "छेका", "सगाई"] },
  { inName: "Rudrabhishek", words: ["rudrabhishek", "abhishek", "रुद्राभिषेक", "अभिषेक"] },
  { inName: "Havan", words: ["havan", "hawan", "हवन"] },
  { inName: "Upanayan", words: ["upanayan", "janeu", "उपनयन", "जनेऊ"] },
  { inName: "Jaap", words: ["jaap", "जाप"] },
  { inName: "Vehicle", words: ["vehicle", "gadi", "gaadi", "bike", "vahan", "scooter", "गाड़ी", "वाहन", "बाइक", "कार"] },
  { inName: "Satyanarayan", words: ["satyanarayan", "सत्यनारायण"] },
  { inName: "Mundan", words: ["mundan", "मुंडन"] },
  { inName: "Room", words: ["room", "kamra", "रूम", "कमरा", "कमरे"] },
  { inName: "Hall", words: ["hall", "marriage", "wedding", "shadi", "shaadi", "vivah", "हॉल", "शादी", "विवाह"] },
  { inName: "Mandap", words: ["mandap", "marriage", "wedding", "shadi", "shaadi", "vivah", "मंडप", "शादी", "विवाह"] },
  { inName: "Kitchen", words: ["kitchen", "किचन", "रसोई"] },
];

const isOpenNow = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const part = (type: string) => Number(parts.find((item) => item.type === type)?.value);
  const minutes = part("hour") * 60 + part("minute");

  return minutes >= templeTimings[0].startMinutes && minutes < templeTimings[templeTimings.length - 1].startMinutes;
};

const topics: Topic[] = [
  {
    id: "timings",
    strong: ["timing", "aarti", "arti", "darshan", "open", "close", "closing", "schedule", "bhog", "khul", "kapat", "kapaat", "band hota", "आरती", "दर्शन", "समय", "टाइम", "खुल", "बंद", "कपाट", "भोग"],
    weak: ["time", "when", "today", "now", "kab", "baje", "samay", "कब", "बजे", "आज"],
    answer: (language) => ({
      text: [
        isOpenNow()
          ? pick(language, "By the regular timings, the temple is open now.", "नियमित समय के अनुसार मंदिर अभी खुला है।")
          : pick(language, "By the regular timings, the temple is closed now.", "नियमित समय के अनुसार मंदिर अभी बंद है।"),
        list(templeTimings.map((item) => `${item.time}: ${local(language, item.title)}`)),
        pick(language, "Timings can change on festivals and special puja days.", "त्योहार और विशेष पूजा के दिन समय बदल सकता है।"),
      ].join("\n\n"),
      links: [
        { label: pick(language, "Darshan page", "दर्शन पेज"), href: "/darshan" },
        { label: pick(language, "Aarti & Puja page", "आरती और पूजा पेज"), href: "/aarti-puja" },
      ],
    }),
  },
  {
    id: "live",
    strong: ["live", "live darshan", "online darshan", "youtube", "लाइव", "लाइव दर्शन", "ऑनलाइन दर्शन", "यूट्यूब"],
    weak: ["video", "वीडियो"],
    answer: (language) => ({
      text: pick(language, "You can watch live darshan on the Darshan page when a broadcast is available.", "प्रसारण उपलब्ध होने पर आप दर्शन पेज पर लाइव दर्शन देख सकते हैं।"),
      links: [{ label: pick(language, "Open Darshan page", "दर्शन पेज खोलें"), href: "/darshan" }],
    }),
  },
  {
    id: "lyrics",
    strong: ["lyrics", "aarti text", "om jai shiv", "aarti download", "आरती के बोल", "आरती डाउनलोड", "ॐ जय शिव"],
    weak: ["download", "print", "डाउनलोड"],
    answer: (language) => ({
      text: pick(language, "The full Shiv Aarti is on the Aarti & Puja page. You can read, print or download it there.", "पूरी शिव आरती, आरती और पूजा पेज पर है। वहाँ आप इसे पढ़, प्रिंट या डाउनलोड कर सकते हैं।"),
      links: [{ label: pick(language, "Read Shiv Aarti", "शिव आरती पढ़ें"), href: "/aarti-puja" }],
    }),
  },
  {
    id: "seva",
    strong: ["seva rate", "price", "cost", "charge", "fees", "booking", "sankalp", "kharch", "kitna lag", "kitne ka", "दर", "शुल्क", "खर्च", "कितना लग", "बुकिंग", "संकल्प"],
    weak: ["puja", "pooja", "seva", "rate", "book", "kitna", "how much", "पूजा", "सेवा", "कितना", "कितने", "बुक"],
    answer: (language, words) => {
      const asked = sevaWords.filter((seva) => countKeywords(words, seva.words) > 0);
      const matches = sevaRates.filter((rate) => asked.some((seva) => rate.name.includes(seva.inName)));
      const rates = matches.length > 0 ? matches : sevaRates;

      return {
        text: [
          pick(language, "Here are the temple's seva rates:", "मंदिर की सेवा दरें इस प्रकार हैं:"),
          list(rates.map((rate) => `${local(language, rate.name)}: ₹${rate.amount.replace("/-", "")}`)),
          pick(language, "Priest dakshina is separate. Please call the temple to book and confirm.", "पुजारी की दक्षिणा अलग है। बुकिंग और पुष्टि के लिए कृपया मंदिर को फ़ोन करें।"),
        ].join("\n\n"),
        links: [{ label: pick(language, "All seva rates", "सभी सेवा दरें"), href: "/seva-rates" }, callLink(language)],
      };
    },
  },
  {
    id: "donate",
    strong: ["donat", "daan", "chanda", "upi", "bank", "ifsc", "qr", "दान", "चंदा", "बैंक", "यूपीआई"],
    weak: ["pay", "money", "account", "paisa", "खाता", "पैसा"],
    answer: (language) => ({
      text: [
        pick(language, "You can donate any amount by UPI or bank transfer.", "आप यूपीआई या बैंक ट्रांसफ़र से अपनी इच्छा अनुसार दान कर सकते हैं।"),
        list([
          `${pick(language, "UPI ID", "यूपीआई आईडी")}: ${donateUpiDetails.upiId}`,
          `${pick(language, "Bank", "बैंक")}: ${local(language, donateBankDetails.bankName)}`,
          `${pick(language, "Account number", "खाता संख्या")}: ${donateBankDetails.accountNumber}`,
          `IFSC: ${donateBankDetails.ifscCode}`,
        ]),
        pick(language, `Before paying by UPI, check that the name shows as ${donateUpiDetails.payeeName}.`, `यूपीआई से भुगतान करने से पहले देख लें कि नाम ${donateUpiDetails.payeeName} दिख रहा है।`),
      ].join("\n\n"),
      links: [{ label: pick(language, "Donate page and QR code", "दान पेज और QR कोड"), href: "/donate" }],
    }),
  },
  {
    id: "location",
    strong: ["address", "location", "where", "map", "reach", "direction", "kahan", "kaha", "pata", "rasta", "पता", "कहाँ", "कहां", "रास्ता", "नक्शा", "कैसे पहुँच", "कैसे पहुंच"],
    answer: (language) => ({
      text: `${pick(language, "The temple's address is:", "मंदिर का पता है:")}\n\n${local(language, templeAddress)}`,
      links: [
        { label: pick(language, "Open in Google Maps", "गूगल मैप्स में खोलें"), href: templeMapHref },
        { label: pick(language, "Contact page", "संपर्क पेज"), href: "/contact" },
      ],
    }),
  },
  {
    id: "priest",
    strong: ["priest", "pujari", "pandit", "shastri", "jha", "पुजारी", "पंडित", "शास्त्री", "झा"],
    answer: (language) => ({
      text: `${pick(language, "The priests of the temple are:", "मंदिर के पुजारी हैं:")}\n\n${list(
        priestProfiles.map((priest) => `${local(language, priest.fullName)} (${local(language, priest.designation)}): ${priest.contactNumber}`),
      )}`,
      links: [{ label: pick(language, "Priest page", "पुजारी पेज"), href: "/priest" }],
    }),
  },
  {
    id: "committee",
    strong: ["committee", "trust", "chairman", "secretary", "treasurer", "samiti", "समिति", "ट्रस्ट", "अध्यक्ष", "सचिव", "कोषाध्यक्ष"],
    weak: ["member", "सदस्य"],
    answer: (language) => ({
      text: `${pick(language, "The temple committee:", "मंदिर समिति:")}\n\n${list(
        committeeMembers.map((member) => `${local(language, member.name)}: ${local(language, member.role)}`),
      )}`,
      links: [{ label: pick(language, "Committee phone numbers", "समिति के फ़ोन नंबर"), href: "/trust-seva" }],
    }),
  },
  {
    id: "construction",
    strong: ["construction", "renovation", "restoration", "new temple", "nirman", "निर्माण", "जीर्णोद्धार", "नया मंदिर"],
    answer: (language) => ({
      text: pick(language, "The temple is being restored and rebuilt. You can see pictures of the new design on the Mandir Construction page.", "मंदिर का जीर्णोद्धार और पुनर्निर्माण चल रहा है। नए स्वरूप के चित्र मंदिर निर्माण पेज पर देख सकते हैं।"),
      links: [
        { label: pick(language, "Mandir Construction", "मंदिर निर्माण"), href: "/about/construction" },
        { label: pick(language, "Donate", "दान करें"), href: "/donate" },
      ],
    }),
  },
  {
    id: "history",
    strong: ["history", "itihas", "how old", "shivling", "swayambhu", "इतिहास", "पुराना", "प्राचीन", "शिवलिंग", "स्वयंभू"],
    weak: ["about", "old", "story", "purana"],
    answer: (language) => ({
      text: pick(language, "By local belief, this ancient temple at Gaighat is about 400 to 500 years old or more, and its main Shivling is regarded as Swayambhu (self-manifested). The Our History page has the full account.", "स्थानीय मान्यता के अनुसार गायघाट का यह प्राचीन मंदिर लगभग 400 से 500 वर्ष या उससे अधिक पुराना है, और इसका मुख्य शिवलिंग स्वयंभू माना जाता है। पूरी जानकारी इतिहास पेज पर है।"),
      links: [
        { label: pick(language, "Our History", "हमारा इतिहास"), href: "/about/history" },
        { label: pick(language, "About Mandir", "मंदिर के बारे में"), href: "/about" },
      ],
    }),
  },
  {
    id: "events",
    strong: ["event", "festival", "shivratri", "mahashivratri", "shravan", "sawan", "somvar", "panchami", "pradosh", "purnima", "mela", "त्योहार", "उत्सव", "शिवरात्रि", "महाशिवरात्रि", "श्रावण", "सावन", "सोमवार", "पंचमी", "प्रदोष", "पूर्णिमा", "मेला"],
    weak: ["date", "तिथि"],
    answer: (language) => ({
      text: `${pick(language, "The temple's main festivals and events are:", "मंदिर के मुख्य पर्व और आयोजन हैं:")}\n\n${list(
        upcomingEvents.map((event) => local(language, event.title)),
      )}\n\n${pick(language, "I don't have confirmed dates. Please check with the temple before you plan a visit.", "मेरे पास पक्की तिथियाँ नहीं हैं। आने की योजना बनाने से पहले कृपया मंदिर से पूछ लें।")}`,
      links: [callLink(language)],
    }),
  },
  {
    id: "rules",
    strong: ["rule", "guideline", "dress", "clothes", "wear", "photo", "camera", "allowed", "mobile", "kapde", "नियम", "कपड़े", "वस्त्र", "फोटो", "फ़ोटो", "कैमरा", "मोबाइल"],
    answer: (language) => ({
      text: `${pick(language, "When you visit, please:", "मंदिर आने पर कृपया:")}\n\n${list([
        pick(language, "Wear modest clothing.", "शालीन वस्त्र पहनें।"),
        pick(language, "Keep your phone silent and speak softly.", "फ़ोन साइलेंट रखें और धीरे बोलें।"),
        pick(language, "Ask the temple team before taking photos, especially near the sanctum.", "फ़ोटो लेने से पहले मंदिर के सेवकों से पूछें, विशेषकर गर्भगृह के पास।"),
        pick(language, "Follow the volunteers during prasad and meal seva.", "प्रसाद और भोजन सेवा के समय स्वयंसेवकों के निर्देश मानें।"),
      ])}`,
      links: [{ label: pick(language, "Visitor information", "आगंतुक जानकारी"), href: "/information" }],
    }),
  },
  {
    id: "volunteer",
    strong: ["volunteer", "bhandara", "meal", "sevadar", "भंडारा", "स्वयंसेव", "भोजन"],
    weak: ["help", "food", "prasad", "प्रसाद"],
    answer: (language) => ({
      text: pick(language, "To help with meal seva, fill in the volunteer form on the Information page.", "भोजन सेवा में सहयोग के लिए जानकारी पेज पर स्वयंसेवक फ़ॉर्म भरें।"),
      links: [{ label: pick(language, "Information page", "जानकारी पेज"), href: "/information" }],
    }),
  },
  {
    id: "gallery",
    strong: ["gallery", "picture", "images", "photo gallery", "गैलरी", "तस्वीर", "चित्र"],
    answer: (language) => ({
      text: pick(language, "You can see temple photos in the Gallery.", "मंदिर की तस्वीरें गैलरी में देख सकते हैं।"),
      links: [{ label: pick(language, "Open Gallery", "गैलरी खोलें"), href: "/gallery" }],
    }),
  },
  {
    id: "contact",
    strong: ["contact", "phone number", "email", "sampark", "संपर्क", "सम्पर्क", "ईमेल"],
    weak: ["number", "phone", "call", "नंबर", "फोन", "फ़ोन"],
    answer: (language) => ({
      text: `${pick(language, "You can call the temple on", "मंदिर का फ़ोन नंबर है")} ${donateContact.phone}${pick(language, ".", "।")}`,
      links: [callLink(language), { label: pick(language, "Contact page", "संपर्क पेज"), href: "/contact" }],
    }),
  },
  {
    // Common questions the website has no facts for: say so instead of answering something nearby.
    id: "not-known",
    strong: ["parking", "wheelchair", "locker", "toilet", "washroom", "hotel", "dharamshala", "vip", "पार्किंग", "व्हीलचेयर", "शौचालय", "होटल", "धर्मशाला", "वीआईपी"],
    answer: (language) => unknownReply(language),
  },
  {
    id: "thanks",
    strong: ["thank", "thanks", "dhanyavad", "shukriya", "धन्यवाद", "शुक्रिया"],
    answer: (language) => ({ text: pick(language, "You are welcome. Har Har Mahadev!", "आपका स्वागत है। हर हर महादेव!"), links: [] }),
  },
  {
    id: "greeting",
    strong: [],
    weak: ["hello", "hey", "hi", "namaste", "namaskar", "pranam", "mahadev", "नमस्ते", "नमस्कार", "प्रणाम", "महादेव"],
    answer: (language) => ({
      text: pick(language, "Har Har Mahadev! What would you like to know about the temple?", "हर हर महादेव! आप मंदिर के बारे में क्या जानना चाहते हैं?"),
      links: [],
    }),
  },
];

function unknownReply(language: Language): NandiReply {
  return {
    text: pick(
      language,
      `I don't have that information. The temple team can help you on ${donateContact.phone}.`,
      `यह जानकारी मेरे पास नहीं है। मंदिर के सेवक ${donateContact.phone} पर आपकी सहायता कर सकते हैं।`,
    ),
    links: [callLink(language)],
  };
}

export const nandiWelcome = (language: Language) =>
  pick(
    language,
    "Har Har Mahadev! I am Nandi, the temple's automatic helper. Ask me about darshan, puja, donations or how to reach the temple.",
    "हर हर महादेव! मैं नंदी हूँ, मंदिर का स्वचालित सहायक। मुझसे दर्शन, पूजा, दान या मंदिर पहुँचने का रास्ता पूछें।",
  );

export const nandiSuggestions: Record<Language, string[]> = {
  en: ["Temple timings", "Seva rates", "How to donate", "Temple address", "Priest contact", "Temple history"],
  hi: ["मंदिर का समय", "सेवा दरें", "दान कैसे करें", "मंदिर का पता", "पुजारी से संपर्क", "मंदिर का इतिहास"],
};

/** Finds the best topic for a question. Questions typed in Hindi script are answered in Hindi. */
export function askNandi(question: string, siteLanguage: Language): NandiReply & { language: Language } {
  const language: Language = /[\u0900-\u097F]/.test(question) ? "hi" : siteLanguage;
  const words = toWords(question);

  let best: Topic | null = null;
  let bestScore = 0;

  for (const topic of topics) {
    let score = countKeywords(words, topic.strong) * 3 + countKeywords(words, topic.weak);
    if (topic.id === "seva" && sevaWords.some((seva) => countKeywords(words, seva.words) > 0)) score += 4;
    // "not-known" beats a nearby topic, so "parking timing" is not answered with aarti times.
    if (topic.id === "not-known" && score > 0) score += 10;

    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  return { ...(best ? best.answer(language, words) : unknownReply(language)), language };
}
