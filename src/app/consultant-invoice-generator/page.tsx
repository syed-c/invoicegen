import type { Metadata } from "next";
import { ConsultantContent } from "./consultant-content";

export const metadata: Metadata = {
  title: "Consultant Invoice Generator - Create Free Professional Consultant Invoices",
  description: "Free consultant invoice generator for business, IT, and legal consultants worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "consultant invoice generator",
    "consulting invoice",
    "freelance consultant invoice",
    "business consultant invoice",
    "IT consultant invoice",
    "free consultant invoice",
    "online invoice generator"
  ],
};

export default function ConsultantPage() {
  return <ConsultantContent />;
}
