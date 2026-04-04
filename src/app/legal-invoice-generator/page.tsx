import type { Metadata } from "next";
import { LegalContent } from "./legal-content";

export const metadata: Metadata = {
  title: "Legal Invoice Generator - Create Free Professional Lawyer & Attorney Invoices",
  description: "Free legal invoice generator for lawyers, attorneys, and legal consultants worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "legal invoice generator",
    "lawyer invoice",
    "attorney invoice",
    "legal consultant invoice",
    "free legal invoice",
    "online invoice generator"
  ],
  openGraph: {
    title: "Legal Invoice Generator - Free Professional Invoices",
    description: "Create professional legal invoices in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function LegalPage() {
  return <LegalContent />;
}
