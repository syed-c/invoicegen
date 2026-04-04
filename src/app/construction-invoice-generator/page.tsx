import type { Metadata } from "next";
import { ConstructionContent } from "./construction-content";

export const metadata: Metadata = {
  title: "Construction Invoice Generator - Create Free Professional Construction Invoices",
  description: "Free construction invoice generator for contractors, builders, and renovation companies worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "construction invoice generator",
    "contractor invoice",
    "builder invoice",
    "construction company invoice",
    "free contractor invoice",
    "online invoice generator"
  ],
};

export default function ConstructionPage() {
  return <ConstructionContent />;
}
