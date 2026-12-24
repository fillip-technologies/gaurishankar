import type { Metadata } from "next";

import { HistoryPageContent } from "@/components/about";

export const metadata: Metadata = {
  title: "Our History | Shri GauriShankar Temple",
  description: "The history of Shri Gauri Shankar Mahadev Mandir, Gaighat, Patna City.",
};

export default function HistoryPage() {
  return <HistoryPageContent />;
}
