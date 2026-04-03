import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | InvoiceGen",
  description: "InvoiceGen Privacy Policy - Learn how we protect your data. Your privacy is our priority.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">Last updated: April 2026</h2>
            <p>
              At InvoiceGen ("we", "our", or "us"), we take your privacy seriously. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
              when you use our website and invoice generation service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">1. What We Collect</h2>
            <p className="mb-4">We collect minimal data:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>No personal account data</strong> - We don't require registration</li>
              <li><strong>No payment information</strong> - We don't process payments</li>
              <li><strong>Browser-local data only</strong> - Invoice data stays in your browser until you delete it</li>
              <li><strong>Anonymous usage stats</strong> - Basic analytics to improve our service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">2. How We Use Your Data</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To generate your invoices as you request</li>
              <li>To save your invoice drafts in your browser (optional)</li>
              <li>To improve our service based on anonymous usage data</li>
              <li>To respond to your questions or feedback</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">3. Data Storage</h2>
            <p>
              <strong>Your data stays in your browser.</strong> We do not store your invoices, 
              business details, or client information on our servers. When you create an invoice, 
              all data remains on your device until you choose to share or delete it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">4. Data Sharing</h2>
            <p>
              <strong>We don't sell or share your data.</strong> We don't sell your personal 
              information to third parties. We don't share your data with advertisers or marketing companies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">5. Cookies</h2>
            <p>
              We use minimal cookies - only essential ones for basic functionality. 
              We don't use tracking cookies or advertising cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">6. Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your data. 
              Since we don't store data on our servers, your information is inherently more secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">7. Your Rights</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Right to access - You can see what data (if any) we have</li>
              <li>Right to delete - Clear your browser data to remove all stored info</li>
              <li>Right to opt-out - Simply stop using our service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">8. Changes to Policy</h2>
            <p>
              We may update this privacy policy from time to time. If we make significant changes, 
              we'll notify you through the website. Your continued use of InvoiceGen constitutes 
              acceptance of this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">9. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:hello@invoicegen.in" className="text-money">hello@invoicegen.in</a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}