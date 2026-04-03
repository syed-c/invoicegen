import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutClient } from "@/components/layout-client";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { InvoiceModalProvider } from "@/components/invoice-modal-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://invoicegen.in"),
  title: {
    default: "Free Invoice Generator - Create in 60 Seconds | No Signup",
    template: "%s | InvoiceGen",
  },
  description: "Create professional invoices in 60 seconds - no signup required. Free invoice generator with GST support, PDF export, and automatic calculations. Built for Indian freelancers.",
  keywords: [
    "invoice generator", 
    "free invoice maker", 
    "create invoice online", 
    "invoice generator India", 
    "GST invoice generator",
    "freelancer invoice", 
    "no signup invoice",
    "60 second invoice",
    "free invoice template"
  ],
  authors: [{ name: "InvoiceGen" }],
  creator: "InvoiceGen",
  publisher: "InvoiceGen",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://invoicegen.in",
    siteName: "InvoiceGen",
    title: "Free Invoice Generator - Create in 60 Seconds | No Signup",
    description: "Create professional invoices in 60 seconds - no signup required. Built for Indian freelancers with GST support.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "InvoiceGen - Free Invoice Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Generator - Create in 60 Seconds",
    description: "Create professional invoices in 60 seconds - no signup required. Built for Indian freelancers.",
  },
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
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this invoice generator really free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! You can create and download invoices completely free with our invoice generator. There are no hidden charges."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to create an account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No account needed. Our free invoice generator works without signup."
      }
    },
    {
      "@type": "Question",
      "name": "Can I create GST invoices?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! Our invoice generator supports GST-enabled invoices for India."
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "InvoiceGen",
              "description": "Create professional invoices in 60 seconds. Free invoice generator.",
              "url": "https://invoicegen.in",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web, Android, iOS",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "INR",
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "ratingCount": "10000",
              },
            }),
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
