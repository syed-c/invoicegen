import type { Metadata } from "next";
import { BusinessContent } from "./business-content";

export const metadata: Metadata = {
  title: "Business Invoice Generator - Create Free Professional Business Invoices",
  description: "Free business invoice generator for small businesses, LLCs, and corporations worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "business invoice generator",
    "small business invoice",
    "LLC invoice",
    "corporate invoice",
    "free business invoice",
    "online invoice generator"
  ],
};

export default function BusinessPage() {
  return <BusinessContent />;
}
