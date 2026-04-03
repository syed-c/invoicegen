import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About InvoiceGen | Free Invoice Generator for India",
  description: "Learn the story behind InvoiceGen - a free tool built to help Indian freelancers and small businesses create professional invoices easily.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            We Make Invoicing <span className="text-money">Simple</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            InvoiceGen exists because we believe every freelancer deserves professional tools without the complexity or cost.
          </p>
        </div>

        {/* Story Section */}
        <section className="mb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We started InvoiceGen because we were frustrated. As freelancers ourselves, we needed to send invoices but didn't want to:
                </p>
                <ul className="space-y-3 py-4">
                  <li className="flex items-start gap-3">
                    <span className="text-money font-bold">×</span>
                    <span>Pay expensive monthly subscriptions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-money font-bold">×</span>
                    <span>Create accounts just to send one invoice</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-money font-bold">×</span>
                    <span>Learn complicated accounting software</span>
                  </li>
                </ul>
                <p>
                  So we built InvoiceGen - a simple, free tool that lets anyone create professional invoices in seconds. No signup, no credit card, no learning curve.
                </p>
              </div>
            </div>
            <div className="bg-muted rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6">
                  <p className="text-4xl font-bold text-money">50,000+</p>
                  <p className="text-sm text-muted-foreground mt-2">Invoices Created</p>
                </div>
                <div className="text-center p-6">
                  <p className="text-4xl font-bold text-money">10,000+</p>
                  <p className="text-sm text-muted-foreground mt-2">Active Users</p>
                </div>
                <div className="text-center p-6">
                  <p className="text-4xl font-bold text-money">₹2Cr+</p>
                  <p className="text-sm text-muted-foreground mt-2">Invoiced Value</p>
                </div>
                <div className="text-center p-6">
                  <p className="text-4xl font-bold text-money">100%</p>
                  <p className="text-sm text-muted-foreground mt-2">Free Forever</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold mb-12 text-center">What We Believe</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-money/20 flex items-center justify-center mb-4 text-2xl">🎯</div>
              <h3 className="text-xl font-bold mb-3">Simplicity First</h3>
              <p className="text-muted-foreground">
                Complex problems don't need complex solutions. Our invoice generator does one thing - helps you create invoices - and does it exceptionally well.
              </p>
            </div>
            <div className="p-8 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-money/20 flex items-center justify-center mb-4 text-2xl">🔒</div>
              <h3 className="text-xl font-bold mb-3">Privacy by Design</h3>
              <p className="text-muted-foreground">
                Your data stays in your browser. We don't store, track, or sell anything. Your invoices, your business, your privacy.
              </p>
            </div>
            <div className="p-8 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-money/20 flex items-center justify-center mb-4 text-2xl">💚</div>
              <h3 className="text-xl font-bold mb-3">Free Forever</h3>
              <p className="text-muted-foreground">
                Professional tools shouldn't cost money. We offer unlimited free invoices, forever. No trials, no hidden fees, no catch.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="mb-24 bg-muted rounded-2xl p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              To democratize professional invoicing for every Indian freelancer and small business. 
              We want every creative, consultant, and entrepreneur to send invoices that look 
              premium - without spending a rupee.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Try?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join 10,000+ freelancers who've already switched to InvoiceGen.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-cta text-white rounded-lg font-medium hover:bg-cta/90 transition-colors">
            Create Your First Invoice
          </a>
        </section>
      </div>
    </main>
  );
}