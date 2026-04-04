"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, ChevronDown, ChevronUp } from "lucide-react";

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

function FooterSection({ title, links, defaultOpen = false }: { title: string; links: { href: string; label: string }[]; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border last:border-b-0 md:border-b-0">
      <button
        className="flex items-center justify-between w-full py-3 md:py-0 text-left md:cursor-auto"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="font-medium text-foreground">{title}</h4>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 md:hidden" />
        ) : (
          <ChevronDown className="w-4 h-4 md:hidden" />
        )}
      </button>
      <div className={`${isOpen ? 'block' : 'hidden'} md:block`}>
        <div className="flex flex-col gap-2 pb-4 md:pb-0">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="py-6 border-t border-border px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-8">
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">InvoiceGen</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-[280px]">
              Free invoice generator. Create professional invoices in 60 seconds.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex gap-6 lg:gap-8 text-sm w-full md:w-auto">
            <div className="hidden lg:flex flex-col gap-2">
              <h4 className="font-medium text-foreground">Invoice Types</h4>
              <div className="flex flex-col gap-1.5">
                {invoiceTypesPart1.map((link) => (
                  <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex flex-col gap-2">
              <h4 className="font-medium text-foreground invisible lg:visible">.</h4>
              <div className="flex flex-col gap-1.5">
                {invoiceTypesPart2.map((link) => (
                  <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Mobile Accordion */}
            <div className="lg:hidden">
              <FooterSection title="Invoice Types (A-I)" links={invoiceTypesPart1} defaultOpen={true} />
            </div>
            <div className="lg:hidden">
              <FooterSection title="Invoice Types (J-Z)" links={invoiceTypesPart2} />
            </div>
            
            <div className="flex flex-col gap-2">
              <FooterSection title="Documents" links={documentTypes} />
            </div>
            <div className="flex flex-col gap-2">
              <FooterSection title="Company" links={companyLinks} />
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm text-muted-foreground order-2 sm:order-1">
            © 2026 InvoiceGen. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 text-sm text-muted-foreground order-1 sm:order-2">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
