import { Clapperboard, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";

import type { ContactDetail, SocialLink } from "./contact.types";

export const templeAddress =
  "3, Gai Ghat Road, near Gurudwara, Gaighat, Alamganj, Patna, Bihar 800007";

// Opens the temple's own listing in Google Maps
export const templeMapHref =
  "https://www.google.com/maps/search/?api=1&query=Gauri%20Shankar%20Mandir%2C%203%2C%20Gai%20Ghat%20Rd%2C%20Gaighat%2C%20Alamganj%2C%20Patna%2C%20Bihar%20800007";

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
    href: templeMapHref,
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
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3255.847315424767!2d85.2026439!3d25.610617799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5f38fed12907%3A0x6a6bbe246232af62!2sGauri%20Shankar%20Mandir%2C%203%2C%20Gai%20Ghat%20Rd%2C%20near%20Gurudwara%20Shri%2C%20Gaighat%2C%20Alamganj%2C%20Patna%2C%20Bihar%20800007!5e1!3m2!1sen!2sin!4v1798102818811!5m2!1sen!2sin";
