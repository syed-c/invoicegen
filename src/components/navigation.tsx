"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText } from "lucide-react";
import { Button } from "./ui/button";
import { useInvoiceModal } from "./invoice-modal-provider";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gst-invoice-generator", label: "GST Invoice" },
  { href: "/freelancer-invoice-generator", label: "For Freelancers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const { openInvoice } = useInvoiceModal();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">InvoiceGen</span>
          </Link>
        </div>
        
        <div className="hidden lg:flex items-center gap-1 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-lg transition-colors hover-trigger ${
                pathname === link.href
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden sm:block text-sm text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </Link>
          <Button variant="cta" size="sm" className="gap-2" onClick={openInvoice}>
            Create Invoice
          </Button>
        </div>
      </div>
    </nav>
  );
}