import type { AboutContent } from "./about.types";

// Content source: docs/mandir-history.md ("Historic Patna Series", ch. 19).
export const aboutContent: Record<"en" | "hi", AboutContent> = {
  en: {
    title: "Shri Gauri Shankar Mahadev Mandir",
    intro: "A heritage shrine of Mughal-Rajput architecture at Gaighat, Patna City",
    highlights: [
      { label: "Location", value: "Gaighat, Patna City" },
      { label: "Architecture", value: "Mughal-Rajput style" },
      { label: "Period", value: "Post-Jahangir era" },
    ],
    sections: [
      {
        title: "The Temple and its Architecture",
        paragraphs: [
          "Gauri Shankar Mahadev Mandir, Gaighat, Patna City: like the Gurudwara of the Sikh faith immediately west of it, this Mandir stands on a mound, with a number of steps to climb to enter its premises. Architecturally, it is a beautiful amalgam of Mughal-Rajput structural design.",
          "It has no shikhar over its garbh-griha (sanctum); instead it has a Mughal-style dome with a neck of medium height below it. Its mandapa carries a rectangular chhatri placed in an east-west position. The dome as well as the chhatri have groovings with segmental lobes and a rounded top. Both carry the decorative cap of thin lotus petals so commonly found as the head-top of Mughal-Rajput domes and chhatris.",
        ],
      },
      {
        title: "Domes in the Temples of Patna",
        paragraphs: [
          "Dome and shikhar heads are very common architectural features of the Hindu temples of Patna. This is observable in a good number of temples from the pre-Mughal period. Temple tops in domical shape are common in the temples of Gujarat built during the Solanki period. From Gujarat, this design shifted geographically towards Rajasthan, U.P. and Bihar.",
          "With the coming of the Turko-Afghans, the dome-shaped top of a place of worship, imported from western Asia, gave further impetus to its use in Hindu temples. The rise of Mughal-Rajput architecture — which included private residences, temples, cremation cenotaphs etc. — accelerated the use of the dome and chhatri all the more.",
        ],
      },
    ],
  },
  hi: {
    title: "श्री गौरी शंकर महादेव मंदिर",
    intro: "गायघाट, पटना सिटी में मुगल-राजपूत स्थापत्य शैली का एक धरोहर मंदिर",
    highlights: [
      { label: "स्थान", value: "गायघाट, पटना सिटी" },
      { label: "स्थापत्य", value: "मुगल-राजपूत शैली" },
      { label: "काल", value: "जहाँगीर के बाद का काल" },
    ],
    sections: [
      {
        title: "मंदिर और उसकी स्थापत्य कला",
        paragraphs: [
          "गौरी शंकर महादेव मंदिर, गायघाट, पटना सिटी: इसके ठीक पश्चिम में स्थित सिख धर्म के गुरुद्वारे की तरह, यह मंदिर भी एक टीले पर स्थित है, और इसके परिसर में प्रवेश के लिए कई सीढ़ियाँ चढ़नी पड़ती हैं। स्थापत्य की दृष्टि से यह मुगल-राजपूत शैली का एक सुंदर मिश्रण है।",
          "इसके गर्भगृह के ऊपर शिखर नहीं है, बल्कि मुगल शैली का एक गुंबद है, जिसके नीचे मध्यम ऊँचाई की ग्रीवा है। इसके मंडप के ऊपर पूर्व-पश्चिम दिशा में एक आयताकार छतरी बनी है। गुंबद और छतरी दोनों पर खंडीय पंखुड़ियों वाली धारियाँ हैं और इनका शीर्ष गोलाकार है। दोनों के शीर्ष पर कमल की पतली पंखुड़ियों का वह सजावटी मुकुट है, जो मुगल-राजपूत गुंबदों और छतरियों पर सामान्यतः पाया जाता है।",
        ],
      },
      {
        title: "पटना के मंदिरों में गुंबद",
        paragraphs: [
          "गुंबद और शिखर पटना के हिंदू मंदिरों की अत्यंत सामान्य स्थापत्य विशेषताएँ हैं। यह मुगल-पूर्व काल के अनेक मंदिरों में देखा जा सकता है। गुंबदाकार शीर्ष वाले मंदिर गुजरात में सोलंकी काल में बने मंदिरों में आम हैं। गुजरात से यह शैली भौगोलिक रूप से राजस्थान, उत्तर प्रदेश और बिहार की ओर फैली।",
          "तुर्क-अफगानों के आगमन के साथ पश्चिम एशिया से आए गुंबदाकार उपासना-स्थल शीर्ष ने हिंदू मंदिरों में इसके उपयोग को और बढ़ावा दिया। मुगल-राजपूत स्थापत्य के उदय ने — जिसमें निजी आवास, मंदिर, समाधि-छतरियाँ आदि शामिल थे — गुंबद और छतरी के उपयोग की प्रक्रिया को और भी तेज़ कर दिया।",
        ],
      },
    ],
  },
};
