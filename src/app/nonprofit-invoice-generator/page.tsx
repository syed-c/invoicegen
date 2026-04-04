import type { Metadata } from "next";
import { NonprofitContent } from "./nonprofit-content";

export const metadata: Metadata = {
  title: "Nonprofit Invoice Generator - Create Free Professional Nonprofit Invoices",
  description: "Free nonprofit invoice generator for NGOs, charities, and social enterprises worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "nonprofit invoice generator",
    "NGO invoice",
    "charity invoice",
    "donation receipt",
    "nonprofit receipt",
    "free nonprofit invoice",
    "online invoice generator"
  ],
};

export default function NonprofitPage() {
  return <NonprofitContent />;
}
