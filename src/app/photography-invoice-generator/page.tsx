import type { Metadata } from "next";
import { PhotographyContent } from "./photography-content";

export const metadata: Metadata = {
  title: "Photography Invoice Generator - Create Free Professional Photography Invoices",
  description: "Free photography invoice generator for wedding, portrait, and event photographers worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "photography invoice generator",
    "photographer invoice",
    "wedding photographer invoice",
    "portrait photographer invoice",
    "free photography invoice",
    "online invoice generator"
  ],
  openGraph: {
    title: "Photography Invoice Generator - Free Professional Invoices",
    description: "Create professional photography invoices in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function PhotographyPage() {
  return <PhotographyContent />;
}
