import type { Metadata } from "next";
import { FreelancerContent } from "./freelancer-content";

export const metadata: Metadata = {
  title: "Freelancer Invoice Generator - Create Free Professional Invoices",
  description: "Free freelancer invoice generator for independent contractors worldwide. Create professional invoices for designers, developers, writers in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "freelancer invoice generator",
    "freelance invoice template",
    "invoice for freelancers",
    "freelance invoice maker",
    "independent contractor invoice",
    "free freelance invoice",
    "online invoice generator"
  ],
  openGraph: {
    title: "Freelancer Invoice Generator - Free Professional Invoices",
    description: "Create professional freelancer invoices in 60 seconds. No signup required. Download as PDF instantly.",
    type: "website",
  },
};

export default function FreelancerPage() {
  return <FreelancerContent />;
}
