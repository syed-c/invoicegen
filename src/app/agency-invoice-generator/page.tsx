import type { Metadata } from "next";
import { AgencyContent } from "./agency-content";

export const metadata: Metadata = {
  title: "Agency Invoice Generator - Create Free Professional Agency Invoices",
  description: "Free agency invoice generator for marketing, creative, and digital agencies worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "agency invoice generator",
    "marketing agency invoice",
    "creative agency invoice",
    "digital agency invoice",
    "consulting firm invoice",
    "free agency invoice",
    "online invoice generator"
  ],
};

export default function AgencyPage() {
  return <AgencyContent />;
}
