import type { PriestProfile } from "./priest.types";

// Display order matters: the head priest must always stay first.
export const priestProfiles: PriestProfile[] = [
  {
    id: "jitendra-shastri",
    fullName: "Jitendra Shastri",
    designation: "Head Priest",
    isHeadPriest: true,
    contactNumber: "+91 91423 73040",
    introduction:
      "Leads the daily worship and sacred rituals of Shri GauriShankar Temple.",
    photoSrc: "/priest/Jitendra Shastri.png",
    photoAlt: "Photo of Jitendra Shastri, Head Priest",
  },
  {
    id: "tn-jha",
    fullName: "Tarkeshwar Nath Jha",
    designation: "Assistant Priest",
    contactNumber: "+91 80025 80001",
    introduction:
      "Assists in the temple's daily worship and guides visiting devotees.",
    photoSrc: "/priest/TNJha.png",
    photoAlt: "Photo of Tarkeshwar Nath Jha, Assistant Priest",
  },
  {
    id: "rajeev-shastri",
    fullName: "Rajeev Shastri",
    designation: "Assistant Priest",
    contactNumber: "+91 88251 75889",
    email: "rajeevshastri83@gmail.com",
    introduction:
      "Assists in the temple's daily worship and guides visiting devotees.",
    photoSrc: "/priest/rajeev-shastri.png",
    photoAlt: "Photo of Rajeev Shastri, Assistant Priest",
  },
];
