import type { Metadata } from "next";
import { WebDevContent } from "./web-dev-content";

export const metadata: Metadata = {
  title: "Web Development Invoice Generator - Create Free Professional Web Dev Invoices",
  description: "Free web development invoice generator for web developers, programmers, and software developers worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "web development invoice generator",
    "web developer invoice",
    "software developer invoice",
    "programmer invoice",
    "free web development invoice",
    "online invoice generator"
  ],
  openGraph: {
    title: "Web Development Invoice Generator - Free Professional Invoices",
    description: "Create professional web development invoices in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function WebDevPage() {
  return <WebDevContent />;
}
