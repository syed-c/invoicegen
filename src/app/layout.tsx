import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutClient } from "@/components/layout-client";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { InvoiceModalProvider } from "@/components/invoice-modal-provider";

const inter = Inter({ subsets: ["latin"], preload: true });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://invoicegen.app"),
  title: {
    default: "Free Invoice Generator - Create Professional Invoices in 60 Seconds",
    template: "%s | InvoiceGen - Free Invoice Generator",
  },
  description: "Create professional invoices, quotes, receipts, and estimates in 60 seconds. 100% free, no signup required. Download as PDF. Trusted by 50,000+ users worldwide.",
  keywords: [
    "invoice generator",
    "free invoice generator",
    "invoice maker",
    "create invoice online",
    "free invoice template",
    "invoice generator free",
    "professional invoice",
    "no signup invoice",
    "online invoice generator",
    "invoice PDF",
    "free invoice maker",
    "freelancer invoice",
    "business invoice",
    "quote generator",
    "receipt generator",
    "estimate generator"
  ],
  authors: [{ name: "InvoiceGen" }],
  creator: "InvoiceGen",
  publisher: "InvoiceGen",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://invoicegen.app",
    languages: {
      "en": "https://invoicegen.app",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://invoicegen.app",
    siteName: "InvoiceGen",
    title: "Free Invoice Generator - Create Professional Invoices in 60 Seconds",
    description: "Create professional invoices in 60 seconds. 100% free, no signup required. Download as PDF. Trusted by 50,000+ users worldwide.",
    images: [
      {
        url: "https://invoicegen.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "InvoiceGen - Free Invoice Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Generator - Create Professional Invoices in 60 Seconds",
    description: "Create professional invoices in 60 seconds. 100% free, no signup required. Download as PDF.",
    creator: "@invoicegen",
    images: ["https://invoicegen.app/og-image.png"],
  },
  category: "business",
  classification: "Free Invoice Generator, Online Invoice Maker, Invoice Templates",
  verification: {
    google: "google-site-verification-code",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "InvoiceGen",
  "url": "https://invoicegen.app",
  "logo": "https://invoicegen.app/logo.png",
  "description": "Free invoice generator - create professional invoices, quotes, receipts, and estimates in 60 seconds.",
  "sameAs": [
    "https://twitter.com/invoicegen",
    "https://linkedin.com/company/invoicegen"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "hello@invoicegen.app",
    "contactType": "customer service"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "50000",
    "bestRating": "5",
    "worstRating": "1"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  }
};

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "InvoiceGen",
  "description": "Create professional invoices in 60 seconds. Free invoice generator with PDF export.",
  "url": "https://invoicegen.app",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, Android, iOS, Windows, Mac",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "50000"
  },
  "browserRequirements": "Requires JavaScript. Works in all modern browsers.",
  "softwareVersion": "1.0.0",
  "releaseNotes": "https://invoicegen.app/changelog"
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is InvoiceGen really free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! InvoiceGen is 100% free. Create unlimited invoices, quotes, receipts, and estimates. No credit card, no signup, no limits. Ever."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to create an account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No account needed. Simply open the invoice generator, fill in your details, and download your invoice. No email, no registration required."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download invoices as PDF?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! All invoices, quotes, receipts, and estimates can be downloaded instantly as professional PDF documents."
      }
    },
    {
      "@type": "Question",
      "name": "Is my data secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your data stays on your device. We don't store any of your business or client information. Everything is processed locally in your browser."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use InvoiceGen for any business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! InvoiceGen works for freelancers, small businesses, agencies, consultants, and professionals across all industries worldwide."
      }
    },
    {
      "@type": "Question",
      "name": "What payment methods can I include?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can add any payment details including bank transfers, PayPal, Stripe, credit cards, UPI, or custom payment links."
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webApplicationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      </head>
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <LayoutClient>
          <InvoiceModalProvider>
            <Navigation />
            {children}
            <Footer />
          </InvoiceModalProvider>
        </LayoutClient>
      </body>
    </html>
  );
}
