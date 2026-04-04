import type { Metadata } from "next";
import { EducationContent } from "./education-content";

export const metadata: Metadata = {
  title: "Education Invoice Generator - Create Free Professional Education Invoices",
  description: "Free education invoice generator for tutors, training institutes, and coaching centers worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "education invoice generator",
    "tutor invoice",
    "training invoice",
    "coaching invoice",
    "tuition invoice",
    "free education invoice",
    "online invoice generator"
  ],
};

export default function EducationPage() {
  return <EducationContent />;
}
