import type { Metadata } from "next";
import { RealEstateContent } from "./real-estate-content";

export const metadata: Metadata = {
  title: "Real Estate Invoice Generator - Create Free Professional Realtor Invoices",
  description: "Free real estate invoice generator for realtors, real estate agents, and property managers worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "real estate invoice generator",
    "realtor invoice",
    "property manager invoice",
    "real estate agent invoice",
    "free real estate invoice",
    "online invoice generator"
  ],
  openGraph: {
    title: "Real Estate Invoice Generator - Free Professional Invoices",
    description: "Create professional real estate invoices in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function RealEstatePage() {
  return <RealEstateContent />;
}
