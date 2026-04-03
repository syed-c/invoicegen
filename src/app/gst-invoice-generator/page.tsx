import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GST Invoice Generator | Create GST-Compliant Invoices Free",
  description: "Generate GST-compliant invoices in seconds. Free GST invoice generator for Indian businesses. No signup required. Supports HSN codes, tax calculations, and PDF export.",
  keywords: ["GST invoice generator", "GST invoice", "GST compliant invoice", "Indian GST invoice"],
};

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero - Split Layout */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-money/10 text-money text-sm font-medium rounded-full mb-6">
                For Indian Businesses
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                Create GST-Compliant{" "}
                <span className="text-money">Invoices Free</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Generate invoices that meet all GST requirements. 
                Auto-calculated taxes, HSN codes, and instant PDF download.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-cta text-white rounded-lg font-medium hover:bg-cta/90 transition-colors">
                  Create GST Invoice
                </a>
                <a href="/" className="inline-flex items-center gap-2 px-8 py-4 border border-border rounded-lg font-medium hover:bg-muted transition-colors">
                  See how it works
                </a>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mt-8">
                <span className="flex items-center gap-2">
                  <CheckCircle2Icon className="w-4 h-4 text-money" /> No signup required
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2Icon className="w-4 h-4 text-money" /> 100% Compliant
                </span>
              </div>
            </div>

            {/* Right - Invoice Card */}
            <div className="order-1 lg:order-2 relative">
              <div className="bg-card rounded-lg border-2 border-money/20 shadow-[0_30px_60px_rgba(0,0,0,0.12)] p-8 -rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                        <span className="text-white font-bold text-sm">GST</span>
                      </div>
                      <span className="font-bold text-xl">TAX INVOICE</span>
                    </div>
                    <p className="text-sm text-muted-foreground">#GST-2026-0001</p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-medium">Your Business</p>
                    <p className="text-muted-foreground">GSTIN: 27AABCU9603R1ZM</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Web Development</span>
                    <span>₹1,00,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">CGST (9%)</span>
                    <span>₹9,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SGST (9%)</span>
                    <span>₹9,000</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-money">₹1,18,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-left">
              <p className="text-3xl md:text-4xl font-bold">100%</p>
              <p className="text-sm text-muted-foreground mt-2">GST Compliant</p>
            </div>
            <div className="text-left">
              <p className="text-3xl md:text-4xl font-bold">Auto</p>
              <p className="text-sm text-muted-foreground mt-2">Tax Calculation</p>
            </div>
            <div className="text-left">
              <p className="text-3xl md:text-4xl font-bold">HSN</p>
              <p className="text-sm text-muted-foreground mt-2">Codes Included</p>
            </div>
            <div className="text-left">
              <p className="text-3xl md:text-4xl font-bold">Free</p>
              <p className="text-sm text-muted-foreground mt-2">Forever</p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What's Included</h2>
              <p className="text-muted-foreground">Complete GST invoice features for Indian businesses.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-1">GSTIN Details</h3>
                  <p className="text-sm text-muted-foreground">Your 15-digit GST identification number</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-1">HSN Codes</h3>
                  <p className="text-sm text-muted-foreground">Harmonized System codes for goods/services</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-1">Tax Breakdown</h3>
                  <p className="text-sm text-muted-foreground">CGST, SGST, or IGST as applicable</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-1">Place of Supply</h3>
                  <p className="text-sm text-muted-foreground">State and city for tax jurisdiction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">Create GST invoice in 4 simple steps</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">1</div>
              <h3 className="font-semibold mb-2">Add GSTIN</h3>
              <p className="text-sm text-muted-foreground">Enter your 15-digit GST number</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">2</div>
              <h3 className="font-semibold mb-2">Add Items</h3>
              <p className="text-sm text-muted-foreground">List services with HSN codes</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">3</div>
              <h3 className="font-semibold mb-2">Auto Tax</h3>
              <p className="text-sm text-muted-foreground">Taxes calculate automatically</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">4</div>
              <h3 className="font-semibold mb-2">Download PDF</h3>
              <p className="text-sm text-muted-foreground">Get ready-to-send invoice</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Users Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <StarIcon key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">"Finally a free tool that actually generates GST-compliant invoices. Saved me thousands!"</p>
              <div className="pt-4 border-t border-border">
                <p className="font-medium">Rajesh Kumar</p>
                <p className="text-sm text-muted-foreground">Small Business, Bangalore</p>
              </div>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <StarIcon key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">"Auto tax calculation is a lifesaver. No more manual GST math errors."</p>
              <div className="pt-4 border-t border-border">
                <p className="font-medium">Priya Sharma</p>
                <p className="text-sm text-muted-foreground">Freelance Consultant</p>
              </div>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <StarIcon key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">"My clients love the professional GST invoices. Payment is so much faster now."</p>
              <div className="pt-4 border-t border-border">
                <p className="font-medium">Amit Patel</p>
                <p className="text-sm text-muted-foreground">Web Developer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Questions?</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Is this really free for GST invoices?", a: "Yes! Create unlimited GST invoices completely free. No hidden charges, no credit card required." },
              { q: "Are the invoices GST compliant?", a: "Absolutely. Our invoices meet all GST Act requirements including GSTIN, HSN codes, and proper tax breakdown." },
              { q: "Can I use for inter-state invoices?", a: "Yes! Supports IGST for inter-state transactions along with CGST/SGST for intra-state." },
              { q: "Do I need GST registration?", a: "This tool helps create GST invoices. You'll need GST registration if your annual turnover exceeds ₹20 lakhs." },
            ].map((faq, i) => (
              <div key={i} className="border-b border-border pb-4">
                <h3 className="font-medium mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Create GST Invoice Now</h2>
          <p className="text-primary-foreground/70 mb-10 text-lg max-w-xl mx-auto">
            Free. No signup. 100% GST compliant.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-12 py-5 bg-money text-white rounded-lg font-medium hover:bg-money/90">
            Create Free GST Invoice
          </a>
        </div>
      </section>
    </main>
  );
}

function CheckCircle2Icon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22,4 12,14.01 9,11.01" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}