import type { Metadata } from "next";
import { ReceiptContent } from "./receipt-content";

export const metadata: Metadata = {
  title: "Receipt Generator - Create Free Professional Receipts",
  description: "Free receipt generator for businesses worldwide. Create professional payment receipts in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "receipt generator",
    "free receipt generator",
    "receipt maker",
    "create receipt",
    "payment receipt",
    "online receipt generator"
  ],
  openGraph: {
    title: "Receipt Generator - Free Professional Receipts",
    description: "Create professional receipts in 60 seconds. No signup required.",
    type: "website",
  },
};

export default function ReceiptPage() {
  return <ReceiptContent />;
}
