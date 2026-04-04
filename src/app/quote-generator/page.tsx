import type { Metadata } from "next";
import { QuoteContent } from "./quote-content";

export const metadata: Metadata = {
  title: "Quote Generator - Create Free Professional Quotes & Quotations",
  description: "Free quote generator for businesses worldwide. Create professional quotes and quotations in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "quote generator",
    "quotation generator",
    "free quote template",
    "quote maker",
    "create quote",
    "professional quote",
    "online quote generator"
  ],
  openGraph: {
    title: "Quote Generator - Free Professional Quotes",
    description: "Create professional quotes in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function QuotePage() {
  return <QuoteContent />;
}
