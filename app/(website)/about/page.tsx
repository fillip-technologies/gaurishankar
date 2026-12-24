import type { Metadata } from "next";

import { AboutPageContent } from "@/components/about";

export const metadata: Metadata = {
  title: "About Mandir | Shri GauriShankar Temple",
  description: "Shri Gauri Shankar Mahadev Mandir at Gaighat, Patna City, and its Mughal-Rajput architecture.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
