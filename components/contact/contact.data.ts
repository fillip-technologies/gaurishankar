import { Clapperboard, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";

import type { ContactDetail, SocialLink } from "./contact.types";

export const templeAddress = "Shri GauriShankar Temple Campus";

export const contactDetails: ContactDetail[] = [
  {
    label: "Contact Number",
    value: "+91 88251 75889",
    href: "tel:+918825175889",
    icon: Phone,
  },
  {
    label: "Email ID",
    value: "rajeevshastri83@gmail.com",
    href: "mailto:rajeevshastri83@gmail.com",
    icon: Mail,
  },
  {
    label: "Temple Address",
    value: templeAddress,
    href: "https://www.google.com/maps/search/?api=1&query=Shri%20GauriShankar%20Temple",
    icon: MapPin,
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: Globe,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: Share2,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: Clapperboard,
  },
];

export const googleMapEmbedSrc =
  "https://www.google.com/maps?q=Shri%20GauriShankar%20Temple&output=embed";
