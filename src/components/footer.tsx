"use client";

import Link from "next/link";
import { FileText } from "lucide-react";

const invoiceTypesPart1 = [
  { href: "/freelancer-invoice-generator", label: "Freelancer" },
  { href: "/agency-invoice-generator", label: "Agency" },
  { href: "/business-invoice-generator", label: "Business" },
  { href: "/consultant-invoice-generator", label: "Consultant" },
  { href: "/creator-invoice-generator", label: "Creator" },
  { href: "/photography-invoice-generator", label: "Photography" },
  { href: "/web-development-invoice-generator", label: "Web Development" },
];

const invoiceTypesPart2 = [
  { href: "/ecommerce-invoice-generator", label: "E-commerce" },
  { href: "/construction-invoice-generator", label: "Construction" },
  { href: "/healthcare-invoice-generator", label: "Healthcare" },
  { href: "/education-invoice-generator", label: "Education" },
  { href: "/nonprofit-invoice-generator", label: "Nonprofit" },
  { href: "/legal-invoice-generator", label: "Legal" },
  { href: "/real-estate-invoice-generator", label: "Real Estate" },
];

const documentTypes = [
  { href: "/quote-generator", label: "Quote Generator" },
  { href: "/receipt-generator", label: "Receipt Generator" },
  { href: "/estimate-generator", label: "Estimate Generator" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="py-6 border-t border-border px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">InvoiceGen</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Free invoice generator. Create professional invoices in 60 seconds.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm">
            <div className="flex flex-col gap-2">
              <h4 className="font-medium text-foreground">Invoice Types</h4>
              <div className="flex flex-col gap-1.5">
                {invoiceTypesPart1.map((link) => (
                  <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-medium text-foreground invisible">.</h4>
              <div className="flex flex-col gap-1.5">
                {invoiceTypesPart2.map((link) => (
                  <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-medium text-foreground">Documents</h4>
              <div className="flex flex-col gap-1.5">
                {documentTypes.map((link) => (
                  <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-medium text-foreground">Company</h4>
              <div className="flex flex-col gap-1.5">
                {companyLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 InvoiceGen. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}