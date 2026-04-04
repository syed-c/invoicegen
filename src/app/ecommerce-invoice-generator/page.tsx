import type { Metadata } from "next";
import { EcommerceContent } from "./ecommerce-content";

export const metadata: Metadata = {
  title: "E-commerce Invoice Generator - Create Free Professional E-commerce Invoices",
  description: "Free e-commerce invoice generator for online stores, Amazon sellers, and Shopify merchants worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "e-commerce invoice generator",
    "online store invoice",
    "Amazon seller invoice",
    "Shopify invoice",
    "free ecommerce invoice",
    "online invoice generator"
  ],
};

export default function EcommercePage() {
  return <EcommerceContent />;
}
