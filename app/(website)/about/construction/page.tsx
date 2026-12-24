import type { Metadata } from "next";

import { ConstructionPageContent } from "@/components/about";

export const metadata: Metadata = {
  title: "Mandir Construction | Shri GauriShankar Temple",
  description: "Design views, side elevation and heights for the construction of Shri Gauri Shankar Mandir.",
};

export default function ConstructionPage() {
  return <ConstructionPageContent />;
}
