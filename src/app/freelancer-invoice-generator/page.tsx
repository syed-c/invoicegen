import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelancer Invoice Generator | Create Professional Invoices Free",
  description: "Free invoice generator for freelancers. Create professional invoices in 60 seconds. Perfect for designers, developers, consultants, and creators.",
  keywords: ["freelancer invoice generator", "freelance invoice", "designer invoice", "developer invoice", "consultant invoice"],
};

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div>
            <span className="inline-block px-4 py-2 bg-money/10 text-money text-sm font-medium rounded-full mb-6">
              For Freelancers ⚡
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Send Invoices That
              <span className="text-money"> Get Paid Fast</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              Professional invoices in 60 seconds. No accounting degree needed. 
              Just add your details, download, and watch the payments come in.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-cta text-white rounded-lg font-medium hover:bg-cta/90 transition-colors">
                Create Invoice
              </a>
              <span className="inline-flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground">
                ✓ Free forever
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="bg-card rounded-xl border border-border p-8 shadow-xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                      <span className="text-white text-sm font-bold">F</span>
                    </div>
                    <span className="font-bold text-xl">INVOICE</span>
                  </div>
                  <p className="text-sm text-muted-foreground">#FREEL-001</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-medium">Your Name</p>
                  <p className="text-muted-foreground">your@email.com</p>
                </div>
              </div>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Logo Design</span>
                  <span>₹25,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Brand Guidelines</span>
                  <span>₹15,000</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-border font-bold">
                  <span>Total</span>
                  <span className="text-money">₹40,000</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Payment due within 30 days
              </p>
            </div>
          </div>
        </div>

        {/* Freelancer Pain Points */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Your Invoice Matters</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-card rounded-xl border border-border">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="font-bold text-xl mb-3">Save 20+ Minutes</h3>
              <p className="text-muted-foreground">
                Stop wrestling with Word layouts. Create professional invoices in under a minute, not 20.
              </p>
            </div>
            <div className="p-8 bg-card rounded-xl border border-border">
              <div className="text-4xl mb-4">💸</div>
              <h3 className="font-bold text-xl mb-3">Get Paid 2x Faster</h3>
              <p className="text-muted-foreground">
                Professional invoices = serious clients. They pay faster when your invoice looks premium.
              </p>
            </div>
            <div className="p-8 bg-card rounded-xl border border-border">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-bold text-xl mb-3">Look Like a Pro</h3>
              <p className="text-muted-foreground">
                Stand out from the amateurs. Your invoice is your first impression - make it count.
              </p>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">What to Include in Your Invoice</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <span className="text-2xl">1️⃣</span>
                <div>
                  <h3 className="font-semibold">Your Details</h3>
                  <p className="text-sm text-muted-foreground">Name, email, phone, and business address (if any)</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <span className="text-2xl">2️⃣</span>
                <div>
                  <h3 className="font-semibold">Client Details</h3>
                  <p className="text-sm text-muted-foreground">Client name, company, and billing address</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <span className="text-2xl">3️⃣</span>
                <div>
                  <h3 className="font-semibold">Project Description</h3>
                  <p className="text-sm text-muted-foreground">What you delivered, when, and the scope</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <span className="text-2xl">4️⃣</span>
                <div>
                  <h3 className="font-semibold">Payment Breakdown</h3>
                  <p className="text-sm text-muted-foreground">Line items, rates, quantities, and totals</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <span className="text-2xl">5️⃣</span>
                <div>
                  <h3 className="font-semibold">Terms</h3>
                  <p className="text-sm text-muted-foreground">Payment due date, late fees, accepted methods</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <span className="text-2xl">6️⃣</span>
                <div>
                  <h3 className="font-semibold">Bank Details</h3>
                  <p className="text-sm text-muted-foreground">How to pay you - UPI, bank transfer, PayPal</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who is this for */}
        <section className="mb-20 bg-muted rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Who Uses This?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎨</span>
              <span>Graphic Designers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">💻</span>
              <span>Web Developers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✍️</span>
              <span>Content Writers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📸</span>
              <span>Photographers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎬</span>
              <span>Video Editors</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <span>Consultants</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎙️</span>
              <span>Voice Artists</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📱</span>
              <span>App Developers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎮</span>
              <span>Game Designers</span>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-4">Start Invoicing Like a Pro</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Free forever. No signup. No credit card. Just create and send.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-cta text-white rounded-lg font-medium hover:bg-cta/90 transition-colors">
            Create Your First Invoice
          </a>
        </section>
      </div>
    </main>
  );
}