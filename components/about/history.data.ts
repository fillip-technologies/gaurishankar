import type { HistoryContent } from "./about.types";

// The last two sections come from docs/mandir-history.md ("Historic Patna Series",
// ch. 19) and are what `source` refers to. The sections before them were supplied
// by the temple; legends there are worded as local tradition, not as fact.
export const historyContent: Record<"en" | "hi", HistoryContent> = {
  en: {
    title: "Our History",
    intro: "What the building and the historical record can tell us about the mandir's past",
    imageAlt: "The ribbed dome of the mandir lit with festival lights at night",
    sourceLabel: "Source for “Period of Construction” and “The Aurangzeb Myth”",
    source: "Historic Patna Series, chapter 19, Gauri Shanker Mahadev Mandir, pp. 73–75",
    sections: [
      {
        title: "An Ancient Temple, Being Restored",
        paragraphs: [
          "The ancient Shri Gauri Shankar Mahadev Mandir stands at Gaighat (Gulzarbagh) in Patna City. It is now going through a grand phase of rebuilding and restoration.",
          "Work on the sanctum began in September 2026, with plans for a new form in Makrana stone.",
        ],
      },
      {
        title: "Historical Importance",
        paragraphs: [],
        items: [
          {
            title: "Age",
            text: "By local belief and local accounts, the temple is considered to be more than 400 to 500 years old.",
          },
          {
            title: "Stories from Mughal and British times",
            text: "Local tradition says that an attempt was made to damage the temple and its Shivling during the reign of Aurangzeb. It is also said that the British fired bullets to break the Shivling, and that the marks can still be seen on its upper part. These accounts come from local tradition and have not been confirmed by independent records. A historian's view of the Aurangzeb story is given further down this page.",
          },
          {
            title: "Links with Sikh history",
            text: "The temple stands near the bank of the Ganga, close to Takht Shri Harimandir Ji Patna Sahib and the Gaighat Gurudwara, which is associated with the visits of Guru Tegh Bahadur Ji and Guru Gobind Singh Ji. Together they reflect the shared spiritual heritage of the area.",
          },
        ],
      },
      {
        title: "Archaeology and Architecture",
        paragraphs: [],
        items: [
          {
            title: "Traditional brick and lime-surkhi masonry",
            text: "The walls of the part being taken down show that the original structure was built of small, thin bricks, similar to lakhauri bricks, set in lime-surkhi mortar. This way of building is a hallmark of the regional architecture of north India and Bihar in the medieval period, especially the 16th to 18th centuries.",
          },
          {
            title: "Dome and arches",
            text: "The dome with its inverted lotus petals, and the pointed arches of the entrance and niches, show the influence of Mughal and late medieval architecture.",
          },
          {
            title: "Layers of later change",
            text: "Modern ceramic tiles and cement plaster on the outer walls show that local devotees repaired the temple from time to time, which covered the original structure. The old, worn-out structure is now being removed and the temple is being given a new form.",
          },
          {
            title: "The Swayambhu Shivling",
            text: "The main Shivling in the sanctum is believed to be swayambhu (self-manifested). On it appears the raised form of Lord Shiva and Mata Parvati together, as Gauri-Shankar.",
          },
        ],
      },
      {
        title: "Period of Construction",
        paragraphs: [
          "There being no commemorative slab, it cannot be said with certainty when the temple was built. But it is definitely of the post-Jahangir era, when this type of dome had become all the more popular.",
        ],
      },
      {
        title: "The Aurangzeb Myth",
        paragraphs: [
          "Some highly enthusiastic columnists, accustomed to floating hearsay stories, have often hyped the story that Aurangzeb, while chasing his brother Murad, came to Patna and tried to get the temple destroyed as it was obstructing his route of march. Even Shri Ramji Mishra Manohar, without verifying the facts, has repeated this story in his Dastan-e-Patliputra, saying that Aurangzeb tried to destroy this holy campus but failed.",
          "The open fact of history, however, is that Aurangzeb was born on 24th October 1618 at Daund in the Deccan and came to Bihar only once — and that too at the age of six — when his father Prince Khurram (Shahjahan of later years) rebelled against his father Jahangir by refusing to lead the Mughal army for the seizure of Qandahar (now in Afghanistan) from the Safawi rulers of Iran. Prince Khurram and his family, including Mohiuddin (the future Aurangzeb), stayed in the fort of Rohtas near Sasaram in Bihar, where Prince Murad was born on 29th August 1629. The rebel prince returned to the Deccan soon afterwards, never to come back to Bihar again.",
          "On coming of age, Dara Shikoh, the eldest son, lived with his father as the crown prince. Shuja got the viceroyalty of Bengal, Aurangzeb that of the Deccan, and Murad that of Gujarat. On hearing of Shahjahan's illness, the three brothers posted outside the capital rushed towards it to seize the throne. Midway, Aurangzeb made Murad an ally, with an understanding to share the empire between them later. However, on reaching Gwalior, Aurangzeb put Murad in jail.",
          "Due to Aurangzeb's manoeuvring, Shuja was pushed back eastwards in the first round by the army sent by Dara Shikoh. After capturing the royal throne, Aurangzeb once again drove Shuja towards the east and followed him up to Benaras, but not beyond. He returned to Delhi thereafter and never went to Bihar again.",
          "Thus the cooked-up story that Aurangzeb came to Patna in pursuit of Murad (then a prisoner at Gwalior) raises a pertinent question, which ought to be clarified by the myth-creators and others once and for all.",
        ],
      },
    ],
  },
  hi: {
    title: "हमारा इतिहास",
    intro: "मंदिर के अतीत के बारे में इसकी इमारत और ऐतिहासिक अभिलेख क्या बताते हैं",
    imageAlt: "रात में उत्सव की रोशनी से सजा मंदिर का गुंबद",
    sourceLabel: "“निर्माण काल” और “औरंगज़ेब से जुड़ी किंवदंती” का स्रोत",
    source: "हिस्टोरिक पटना सीरीज़, अध्याय 19, गौरी शंकर महादेव मंदिर, पृ. 73–75",
    sections: [
      {
        title: "प्राचीन मंदिर का जीर्णोद्धार",
        paragraphs: [
          "पटना सिटी के गायघाट (गुलजारबाग) में प्राचीन श्री गौरी शंकर महादेव मंदिर स्थित है, जो वर्तमान में अपने भव्य पुनर्निर्माण और जीर्णोद्धार के चरण से गुजर रहा है।",
          "सितंबर 2026 में गर्भगृह के जीर्णोद्धार का कार्य आरंभ हुआ, जिसमें मकराना पत्थर से मंदिर को नया स्वरूप देने की योजना है।",
        ],
      },
      {
        title: "ऐतिहासिक महत्व",
        paragraphs: [],
        items: [
          {
            title: "प्राचीनता और कालखंड",
            text: "स्थानीय मान्यताओं और विवरणों के अनुसार, यह मंदिर लगभग 400 से 500 वर्ष से अधिक पुराना माना जाता है।",
          },
          {
            title: "मुगल और ब्रिटिश काल की अनुश्रुतियाँ",
            text: "स्थानीय किंवदंतियों के अनुसार, मुगल शासक औरंगज़ेब के शासनकाल में इस मंदिर और शिवलिंग को क्षति पहुँचाने का प्रयास किया गया था। यह भी कहा जाता है कि ब्रिटिश काल में अंग्रेजों ने शिवलिंग को खंडित करने के लिए गोलियाँ चलाई थीं, जिनके निशान आज भी शिवलिंग के ऊपरी हिस्से पर मौजूद बताए जाते हैं। ये विवरण स्थानीय अनुश्रुति पर आधारित हैं और इनकी स्वतंत्र अभिलेखीय पुष्टि नहीं हुई है। औरंगज़ेब की कथा पर इतिहासकार का मत इसी पृष्ठ पर आगे दिया गया है।",
          },
          {
            title: "सिख इतिहास से जुड़ाव",
            text: "यह मंदिर गंगा तट के निकट तख्त श्री हरिमंदिर जी पटना साहिब और गायघाट गुरुद्वारा (जहाँ गुरु तेग बहादुर जी और गुरु गोबिंद सिंह जी का आगमन हुआ था) के समीप स्थित है, जो इस क्षेत्र की साझा आध्यात्मिक विरासत को दर्शाता है।",
          },
        ],
      },
      {
        title: "पुरातात्विक और स्थापत्य तत्व",
        paragraphs: [],
        items: [
          {
            title: "परंपरागत ईंट और चूना-सुर्खी निर्माण",
            text: "मंदिर के तोड़े जा रहे हिस्से की दीवारों को देखने से स्पष्ट होता है कि इसकी मूल संरचना पतली और छोटी ईंटों (लखौरी ईंटों के समान) तथा चूना-सुर्खी के गारे से बनी थी। यह निर्माण शैली मध्यकाल (विशेषकर 16वीं-18वीं शताब्दी) के उत्तर भारतीय और बिहार के क्षेत्रीय स्थापत्य की प्रमुख पहचान है।",
          },
          {
            title: "गुंबद और मेहराबदार शैली",
            text: "मंदिर के ऊपरी हिस्से में बना उल्टे कमल की पंखुड़ियों वाला गुंबद और प्रवेश द्वार तथा आलों में बनी नुकीली मेहराबें मुगलकालीन और उत्तर-मध्यकालीन स्थापत्य कला के प्रभाव को दर्शाती हैं।",
          },
          {
            title: "स्तरीय निर्माण और परवर्ती बदलाव",
            text: "मंदिर की बाहरी दीवारों पर लगे आधुनिक सिरेमिक टाइल्स और सीमेंट का प्लास्टर इस बात का प्रमाण है कि समय-समय पर स्थानीय श्रद्धालुओं द्वारा इसका जीर्णोद्धार किया गया, जिससे मूल संरचना ढक गई थी। वर्तमान में पुराने जर्जर ढाँचे को हटाकर इसे नया स्वरूप दिया जा रहा है।",
          },
          {
            title: "स्वयंभू शिवलिंग और मूर्ति कला",
            text: "मंदिर के गर्भगृह में स्थापित मुख्य शिवलिंग को 'स्वयंभू' (स्वतः प्रकट) माना जाता है, जिस पर भगवान शिव और माता पार्वती के संयुक्त रूप (गौरी-शंकर) की आकृति उभरी हुई है।",
          },
        ],
      },
      {
        title: "निर्माण काल",
        paragraphs: [
          "कोई स्मारक शिलालेख न होने के कारण यह निश्चित रूप से नहीं कहा जा सकता कि मंदिर का निर्माण कब हुआ। परंतु यह निश्चित रूप से जहाँगीर के बाद के काल का है, जब इस प्रकार का गुंबद और भी अधिक लोकप्रिय हो गया था।",
        ],
      },
      {
        title: "औरंगज़ेब से जुड़ी किंवदंती",
        paragraphs: [
          "सुनी-सुनाई कहानियाँ फैलाने के आदी कुछ अति-उत्साही स्तंभकारों ने अक्सर यह कहानी बढ़ा-चढ़ाकर प्रचारित की है कि औरंगज़ेब अपने भाई मुराद का पीछा करते हुए पटना आया था और उसने इस मंदिर को नष्ट करवाने का प्रयास किया, क्योंकि यह उसके कूच के मार्ग में बाधा बन रहा था। यहाँ तक कि श्री रामजी मिश्र 'मनोहर' ने भी तथ्यों की पुष्टि किए बिना अपनी पुस्तक दास्तान-ए-पाटलिपुत्र में यह बात दोहराई है कि औरंगज़ेब ने इस पवित्र परिसर को नष्ट करने का प्रयास किया, किंतु असफल रहा।",
          "परंतु इतिहास का स्पष्ट तथ्य यह है कि औरंगज़ेब का जन्म 24 अक्टूबर 1618 को दक्कन के दाउद में हुआ था, और वह केवल एक बार बिहार आया — वह भी छह वर्ष की आयु में — जब उसके पिता शहज़ादा ख़ुर्रम (आगे चलकर शाहजहाँ) ने ईरान के सफ़वी शासकों से कंधार (अब अफ़ग़ानिस्तान में) को जीतने के लिए मुगल सेना का नेतृत्व करने से इनकार कर अपने पिता जहाँगीर के विरुद्ध विद्रोह किया था। शहज़ादा ख़ुर्रम और उनका परिवार, जिसमें मोहिउद्दीन (भावी औरंगज़ेब) भी था, बिहार में सासाराम के निकट रोहतास के किले में रहे, जहाँ 29 अगस्त 1629 को शहज़ादा मुराद का जन्म हुआ। विद्रोही शहज़ादा इसके शीघ्र बाद दक्कन लौट गया और फिर कभी बिहार नहीं आया।",
          "वयस्क होने पर सबसे बड़ा पुत्र दारा शिकोह युवराज के रूप में अपने पिता के साथ रहा। शुजा को बंगाल की, औरंगज़ेब को दक्कन की और मुराद को गुजरात की सूबेदारी मिली। शाहजहाँ की बीमारी का समाचार सुनकर राजधानी से बाहर तैनात तीनों भाई सिंहासन पर कब्ज़ा करने के उद्देश्य से राजधानी की ओर दौड़ पड़े। रास्ते में औरंगज़ेब ने मुराद को बाद में साम्राज्य बाँटने के समझौते के साथ अपना सहयोगी बना लिया। किंतु ग्वालियर पहुँचकर औरंगज़ेब ने मुराद को कैद कर लिया।",
          "औरंगज़ेब की चालों के कारण पहले चरण में दारा शिकोह द्वारा भेजी गई सेना ने शुजा को पूर्व की ओर खदेड़ दिया। राजसिंहासन पर अधिकार करने के बाद औरंगज़ेब ने एक बार फिर शुजा को पूर्व की ओर खदेड़ा और बनारस तक उसका पीछा किया, किंतु उससे आगे नहीं गया। इसके बाद वह दिल्ली लौट गया और फिर कभी बिहार नहीं गया।",
          "अतः यह गढ़ी हुई कहानी कि औरंगज़ेब मुराद (जो उस समय ग्वालियर में कैदी था) का पीछा करते हुए पटना आया, एक गंभीर प्रश्न खड़ा करती है, जिसका स्पष्टीकरण किंवदंती गढ़ने वालों और अन्य लोगों को सदा के लिए देना चाहिए।",
        ],
      },
    ],
  },
};
