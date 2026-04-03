"use client";

import Link from "next/link";
import { FileText } from "lucide-react";

const footerLinks = [
  {
    title: "Generator",
    links: [
      { href: "/gst-invoice-generator", label: "GST Invoice" },
      { href: "/freelancer-invoice-generator", label: "For Freelancers" },
      { href: "/simple-invoice-template", label: "Templates" },
    ]
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ]
  }
];

export function Footer() {
  return (
    <footer className="py-10 border-t border-border px-6">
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
              Free invoice generator for Indian freelancers. Create professional invoices in 60 seconds.
            </p>
          </div>
          
          <div className="flex gap-12">
            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <h4 className="font-semibold text-sm">{group.title}</h4>
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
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