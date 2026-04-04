import type { Metadata } from "next";
import { HealthcareContent } from "./healthcare-content";

export const metadata: Metadata = {
  title: "Healthcare Invoice Generator - Create Free Professional Healthcare Invoices",
  description: "Free healthcare invoice generator for clinics, hospitals, doctors, and medical practitioners worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "healthcare invoice generator",
    "medical invoice",
    "clinic invoice",
    "doctor invoice",
    "hospital invoice",
    "free healthcare invoice",
    "online invoice generator"
  ],
};

export default function HealthcarePage() {
  return <HealthcareContent />;
}
