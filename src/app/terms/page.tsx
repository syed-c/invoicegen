import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | InvoiceGen",
  description: "InvoiceGen Terms of Service - Understand the terms of using our free invoice generator.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">Last updated: April 2026</h2>
            <p>
              Welcome to InvoiceGen! By using our website and invoice generation service, 
              you agree to these Terms of Service. Please read them carefully.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using InvoiceGen, you accept and agree to be bound by 
              the terms and provisions of this agreement. If you do not agree to these 
              terms, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">2. Use License</h2>
            <p className="mb-4">Permission is granted to use InvoiceGen free of charge, subject to the following:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You may use InvoiceGen to create invoices for personal or business use</li>
              <li>You may generate up to 10 invoices per month on the free plan</li>
              <li>You must not modify or copy our software or attempt to reverse engineer it</li>
              <li>You must not use InvoiceGen for any unlawful purpose</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">3. Service Description</h2>
            <p>
              InvoiceGen provides a free online tool for creating professional invoices. 
              We reserve the right to modify, suspend, or discontinue any part of the service 
              at any time. We'll provide notice of significant changes when possible.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">4. User Responsibilities</h2>
            <p className="mb-4">When using InvoiceGen, you agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate information in your invoices</li>
              <li>Use the service only for lawful purposes</li>
              <li>Not attempt to gain unauthorized access to our systems</li>
              <li>Not use the service in any way that could damage or impair it</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">5. Invoice Content</h2>
            <p>
              You are solely responsible for the content of invoices you create using our service. 
              InvoiceGen does not verify the accuracy or legality of your invoices. You confirm 
              that all information provided is accurate and that you have the right to use any 
              business or client information included.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">6. Disclaimer</h2>
            <p>
              <strong>InvoiceGen is provided "as is" without warranty of any kind.</strong> 
              We do not guarantee that the service will be error-free, secure, or uninterrupted. 
              We make no warranties regarding the accuracy or reliability of generated invoices.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">7. Limitation of Liability</h2>
            <p>
              In no event shall InvoiceGen be liable for any indirect, incidental, special, 
              consequential, or punitive damages, including without limitation, loss of profits, 
              data, use, goodwill, or other intangible losses resulting from your use of the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">8. GST/Tax Compliance</h2>
            <p>
              While InvoiceGen provides templates that can help with GST compliance, we make 
              no guarantees that invoices generated will meet all legal requirements. 
              Users are responsible for ensuring their invoices comply with applicable laws 
              and regulations in their jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">9. Intellectual Property</h2>
            <p>
              The InvoiceGen name, logo, and all related content are the property of InvoiceGen. 
              You may not copy, reproduce, or distribute any part of our service without our 
              written permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">10. Termination</h2>
            <p>
              We may terminate or suspend your access to InvoiceGen immediately, without 
              prior notice, for any breach of these terms. Upon termination, your right 
              to use the service will immediately cease.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">11. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India. 
              Any disputes arising from these terms will be subject to the exclusive jurisdiction 
              of the courts in India.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">12. Contact</h2>
            <p>
              For questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:hello@invoicegen.in" className="text-money">hello@invoicegen.in</a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}