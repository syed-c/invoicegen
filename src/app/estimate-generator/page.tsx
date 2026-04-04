import type { Metadata } from "next";
import { EstimateContent } from "./estimate-content";

export const metadata: Metadata = {
  title: "Estimate Generator - Create Free Professional Estimates",
  description: "Free estimate generator for contractors and businesses worldwide. Create professional estimates and cost quotes in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "estimate generator",
    "free estimate generator",
    "estimate maker",
    "cost estimate",
    "create estimate",
    "project estimate",
    "online estimate generator"
  ],
  openGraph: {
    title: "Estimate Generator - Free Professional Estimates",
    description: "Create professional estimates in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function EstimatePage() {
  return <EstimateContent />;
}
