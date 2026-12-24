export type StudySection = {
  title?: string;
  /** Lines starting with "• " are shown as list points. */
  lines: string[];
};

// The Hindi was supplied by the temple and is published word for word: do not
// reword it. The English versions below are translations of it.
const overviewHindi: StudySection[] = [
  {
    lines: [
      "पटना सिटी के गायघाट (गुलजारबाग) स्थित प्राचीन श्री गौरी शंकर महादेव मंदिर है, जो वर्तमान में अपने भव्य पुनर्निर्माण और जीर्णोद्धार के चरण से गुजर रहा है।",
      "इस मंदिर के प्रमुख ऐतिहासिक और पुरातात्विक तत्व निम्नलिखित हैं:",
    ],
  },
  {
    title: "1. ऐतिहासिक महत्व",
    lines: [
      "• प्राचीनता और कालखंड: स्थानीय मान्यताओं और ऐतिहासिक विवरणों के अनुसार, यह मंदिर लगभग 400 से 500 वर्ष से अधिक पुराना माना जाता है।",
      "• मुगल और ब्रिटिश काल के साक्ष्य: इतिहास और स्थानीय किवदंतियों के अनुसार, मुगल शासक औरंगजेब के शासनकाल में इस मंदिर और शिवलिंग को क्षति पहुँचाने का प्रयास किया गया था। इसके अलावा, ब्रिटिश काल में भी अंग्रेजों द्वारा शिवलिंग को खंडित करने के लिए गोलियां चलाए जाने के निशान आज भी शिवलिंग के ऊपरी हिस्से पर मौजूद बताए जाते हैं।",
      "• सिख इतिहास से जुड़ाव: यह मंदिर गंगा तट के निकट तख्त श्री हरिमंदिर जी पटना साहिब और गायघाट गुरुद्वारा (जहाँ गुरु तेग बहादुर जी और गुरु गोविंद सिंह जी का आगमन हुआ था) के समीप स्थित है, जो इस क्षेत्र की सांझा आध्यात्मिक विरासत को दर्शाता है।",
    ],
  },
  {
    title: "2. पुरातात्विक और स्थापत्य तत्व",
    lines: [
      "• परंपरागत ईंट और चूना-सुर्खी निर्माण: तस्वीर में मंदिर के तोड़े जा रहे हिस्से की दीवारों को देखने से स्पष्ट होता है कि इसकी मूल संरचना पतली और छोटी ईंटों (लखौरी ईंटों के समान) तथा चूना-सुर्खी के गारे से बनी थी। यह निर्माण शैली मध्यकाल (विशेषकर 16वीं-18वीं शताब्दी) के उत्तर भारतीय और बिहार के क्षेत्रीय स्थापत्य की प्रमुख पहचान है।",
      "• गुंबद और मेहराबदार शैली (Indo-Islamic Influence): मंदिर के ऊपरी हिस्से में बना उल्टे कमल (Inverted Lotus) की पंखुड़ियों वाला गुंबद और प्रवेश द्वार तथा आलों (Niches) में बनी नुकीली मेहराबें (Pointed Arches) मुगलकालीन और उत्तर-मध्यकालीन स्थापत्य कला के प्रभाव को दर्शाती हैं।",
      "• स्तरीय निर्माण और परवर्ती बदलाव: मंदिर की बाहरी दीवारों पर लगे आधुनिक सिरेमिक टाइल्स और सीमेंट का प्लास्टर इस बात का प्रमाण है कि समय-समय पर स्थानीय श्रद्धालुओं द्वारा इसका जीर्णोद्धार किया गया, जिससे मूल पुरातात्विक संरचना ढक गई थी। वर्तमान में पुराने जर्जर ढांचे को हटाकर इसे नया स्वरूप दिया जा रहा है।",
      "• स्वयंभू शिवलिंग और मूर्ति कला: मंदिर के गर्भगृह में स्थापित मुख्य शिवलिंग को 'स्वयंभू' (स्वतः प्रकट) माना जाता है, जिस पर भगवान शिव और माता पार्वती के संयुक्त रूप (गौरी-शंकर) की आकृति उभरी हुई है।",
    ],
  },
];

const studyHindi: StudySection[] = [
  {
    lines: [
      "• पटना सिटी के गायघाट स्थित प्राचीन श्री गौरी शंकर महादेव मंदिर: ऐतिहासिक, स्थापत्यिक एवं जीर्णोद्धार-संबंधी अध्ययन",
      "• English: The Ancient Shri Gauri Shankar Mahadev Temple at Gayghat, Patna City: An Historical, Architectural, and Conservation Study",
    ],
  },
  {
    title: "2. दावों का सत्यापन और स्रोतों का वर्गीकरण (Source Verification)",
    lines: [
      "शोध-पत्र या सिनोप्सिस में लोक-स्मृति (Oral Tradition) और अभिलेखीय/पुरातात्विक साक्ष्य (Documentary/Archaeological Evidence) को अलग-अलग रखना ज़रूरी है:",
      "• कालखंड व पुनर्निर्माण: स्थानीय विवरणों में इसे लगभग 400–500 वर्ष पुराना माना जाता है, और सितंबर 2026 में गर्भगृह के जीर्णोद्धार/पुनर्निर्माण की शुरुआत (मकराना पत्थर व नए स्वरूप की योजनाओं सहित) दर्ज है। शोध में इस बात का दस्तावेज़ीकरण करें कि पुनर्निर्माण से पहले मूल संरचना के कौन-से हिस्से मापे या फ़ोटोग्राफ़ किए गए।",
      "• मुगल व औपनिवेशिक संदर्भ: मुगलकालीन सर्वे/नक़्शों और मुंशी गंगाराम की प्राचीन पटना में इसके उल्लेख की जांच मूल प्रतियों या उद्धरणों से करें। औरंगजेब या ब्रिटिश सैनिकों से जुड़ी कथाओं को स्थानीय अनुश्रुति (folk memory) के रूप में प्रस्तुत करें जब तक कि स्वतंत्र अभिलेखीय पुष्टि न मिले।",
      "• गायघाट नामकरण व सिख भूगोल: 'गोघट/गायघाट' से जुड़ी कथाओं तथा गंगा तट पर तख्त श्री हरिमंदिर जी पटना साहिब और गायघाट क्षेत्र के साथ इसके स्थानिक सह-अस्तित्व का मानचित्र-आधारित अध्ययन करें।",
    ],
  },
  {
    title: "3. स्थापत्य व 'Rescue Documentation' के बिंदु",
    lines: [
      "क्योंकि पुराना ढांचा हट रहा है या बदला जा रहा है, इसलिए दस्तावेज़ीकरण का महत्व बढ़ जाता है:",
      "• ईंट व गारा: लखौरी-सदृश ईंटों के आयाम, जोड़ की मोटाई और चूना-सुर्खी के नमूनों (यदि अनुमति हो तो) का तुलनात्मक नोट।",
      "• रूपांकन: उल्टे कमल गुंबद, नुकीली मेहराबें और परवर्ती सीमेंट/टाइल स्तरों का stratigraphic क्रम।",
      "• गर्भगृह व मूर्ति: स्वयंभू शिवलिंग/गौरी-शंकर आकृति के संरक्षण की स्थिति और नए मकराना/सफ़ेद संगमरमर ढांचे के साथ उसके संबंध का अभिलेखन।",
    ],
  },
  {
    title: "4. प्राथमिक व द्वितीयक स्रोत सूची (चेकलिस्ट)",
    lines: [
      "• क्षेत्रीय कार्य: मंदिर समिति/पुजारियों से साक्षात्कार, शिलान्यास/भूमि-पूजन के अभिलेख व फ़ोटो, आलमगंज/पटना सिटी के स्थानीय गजेटियर व नगर निगम रिकॉर्ड।",
      "• संस्थागत संदर्भ: भारतीय पुरातत्व सर्वेक्षण (ASI) की क्षेत्रीय रिपोर्टें, बिहार राज्य पुरातत्व निदेशालय, तथा बिहार संग्रहालय या स्थानीय संग्रहण में तुलनात्मक मध्यकालीन सामग्री।",
      "अपने शोध को और सटीक बनाने के लिए बताएं:",
      "• शोध का स्तर (M.A. dissertation, Ph.D. synopsis, या journal paper)",
      "• मुख्य फोकस (स्थापत्य/संरक्षण, स्थानीय इतिहास, या गायघाट-पटना सिटी का धार्मिक भूगोल)",
    ],
  },
];

const overviewEnglish: StudySection[] = [
  {
    lines: [
      "The ancient Shri Gauri Shankar Mahadev Temple is located at Gaighat (Gulzarbagh) in Patna City. It is currently going through a grand phase of reconstruction and restoration.",
      "The main historical and archaeological elements of this temple are as follows:",
    ],
  },
  {
    title: "1. Historical Importance",
    lines: [
      "• Antiquity and period: According to local beliefs and historical accounts, this temple is considered to be about 400 to 500 years old, or even older.",
      "• Evidence from the Mughal and British periods: According to history and local legends, an attempt was made to damage this temple and its Shivling during the reign of the Mughal ruler Aurangzeb. In addition, marks from bullets said to have been fired by the British to break the Shivling during the British period are reported to be still present on its upper part.",
      "• Connection with Sikh history: This temple stands near the bank of the Ganga, close to Takht Shri Harimandir Ji Patna Sahib and the Gaighat Gurudwara (visited by Guru Tegh Bahadur Ji and Guru Gobind Singh Ji), which reflects the shared spiritual heritage of this area.",
    ],
  },
  {
    title: "2. Archaeological and Architectural Elements",
    lines: [
      "• Traditional brick and lime-surkhi construction: The walls in the part of the temple being taken down, as seen in the picture, make it clear that the original structure was built of thin, small bricks (similar to lakhauri bricks) and lime-surkhi mortar. This style of construction is a key feature of the regional architecture of North India and Bihar in the medieval period (especially the 16th–18th centuries).",
      "• Dome and arched style (Indo-Islamic Influence): The dome with inverted lotus petals on the upper part of the temple, and the pointed arches in the entrance and niches, show the influence of Mughal and late medieval architecture.",
      "• Layered construction and later changes: The modern ceramic tiles and cement plaster on the outer walls are evidence that local devotees renovated the temple from time to time, which covered the original archaeological structure. The old, dilapidated structure is now being removed and the temple is being given a new form.",
      "• Swayambhu Shivling and sculpture: The main Shivling in the sanctum of the temple is believed to be 'Swayambhu' (self-manifested), and bears the raised figure of the combined form of Lord Shiva and Mata Parvati (Gauri-Shankar).",
    ],
  },
];

const studyEnglish: StudySection[] = [
  {
    lines: [
      "• The Ancient Shri Gauri Shankar Mahadev Temple at Gayghat, Patna City: An Historical, Architectural, and Conservation Study",
    ],
  },
  {
    title: "2. Verification of Claims and Classification of Sources",
    lines: [
      "In a research paper or synopsis, it is necessary to keep oral tradition and documentary/archaeological evidence separate:",
      "• Period and reconstruction: Local accounts consider it about 400–500 years old, and the start of the restoration/reconstruction of the sanctum in September 2026 (including plans for Makrana stone and a new form) is on record. The research should document which parts of the original structure were measured or photographed before reconstruction.",
      "• Mughal and colonial context: Check mentions of the temple in Mughal-period surveys/maps and in Munshi Gangaram's Prachin Patna against original copies or quotations. Present the stories connected with Aurangzeb or British soldiers as local folk memory until independent documentary confirmation is found.",
      "• The name Gaighat and Sikh geography: Carry out a map-based study of the stories connected with 'Goghat/Gaighat', and of the temple's spatial coexistence with Takht Shri Harimandir Ji Patna Sahib on the bank of the Ganga and the Gaighat area.",
    ],
  },
  {
    title: "3. Points for Architecture and 'Rescue Documentation'",
    lines: [
      "Because the old structure is being removed or replaced, documentation becomes more important:",
      "• Brick and mortar: A comparative note on the dimensions of the lakhauri-like bricks, the thickness of the joints, and samples of the lime-surkhi (if permitted).",
      "• Motifs: The stratigraphic sequence of the inverted lotus dome, the pointed arches, and the later cement/tile layers.",
      "• Sanctum and image: A record of the state of conservation of the Swayambhu Shivling/Gauri-Shankar figure and its relationship with the new Makrana/white marble structure.",
    ],
  },
  {
    title: "4. List of Primary and Secondary Sources (Checklist)",
    lines: [
      "• Field work: Interviews with the temple committee/priests, records and photos of the foundation stone laying/Bhoomi Pujan, and local gazetteers and municipal corporation records of Alamganj/Patna City.",
      "• Institutional references: Regional reports of the Archaeological Survey of India (ASI), the Bihar State Directorate of Archaeology, and comparative medieval material in the Bihar Museum or local collections.",
      "To make your research more precise, please tell us:",
      "• Level of research (M.A. dissertation, Ph.D. synopsis, or journal paper)",
      "• Main focus (architecture/conservation, local history, or the religious geography of Gaighat-Patna City)",
    ],
  },
];

export const templeOverview: Record<"en" | "hi", StudySection[]> = {
  en: overviewEnglish,
  hi: overviewHindi,
};

export const templeStudy: Record<"en" | "hi", StudySection[]> = {
  en: studyEnglish,
  hi: studyHindi,
};
