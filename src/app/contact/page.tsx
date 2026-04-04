import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | InvoiceGen - Free Invoice Generator",
  description: "Get in touch with InvoiceGen. Questions, feedback, or partnership inquiries. We love hearing from users worldwide.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Let's <span className="text-money">Connect</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">
            Have a question? Found a bug? Want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <select className="w-full px-4 py-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-foreground/20">
                  <option>General Inquiry</option>
                  <option>Bug Report</option>
                  <option>Feature Request</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  placeholder="Tell us what's on your mind..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-cta text-white rounded-lg font-medium hover:bg-cta/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Other ways to reach us</h2>
            
            <div className="space-y-6">
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-lg mb-2">📧 Email</h3>
                <p className="text-muted-foreground mb-3">For all inquiries, email is best.</p>
                <a href="mailto:hello@invoicegen.in" className="text-money font-medium">hello@invoicegen.in</a>
                <p className="text-sm text-muted-foreground mt-2">We usually reply within 24 hours</p>
              </div>

              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-lg mb-2">🐛 Found a Bug?</h3>
                <p className="text-muted-foreground mb-3">
                  We work hard to make InvoiceGen bug-free, but sometimes things slip through.
                </p>
                <p className="text-sm">
                  Please include: what you were doing, what happened, and screenshots if possible.
                </p>
              </div>

              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-lg mb-2">💡 Feature Requests</h3>
                <p className="text-muted-foreground mb-3">
                  Have an idea to make InvoiceGen better? We love hearing suggestions!
                </p>
                <p className="text-sm">
                  Tell us what problem you're trying to solve and how you'd like it to work.
                </p>
              </div>

              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-lg mb-2">🤝 Partnership</h3>
                <p className="text-muted-foreground mb-3">
                  Interested in working together? We're always open to partnerships that help our users.
                </p>
                <p className="text-sm">
                  Send us details about your proposal and we'll get back to you.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ for Contact */}
        <section className="mt-24">
          <h2 className="text-2xl font-bold mb-8">Common Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-muted rounded-xl">
              <h3 className="font-semibold mb-2">Is InvoiceGen really free?</h3>
              <p className="text-muted-foreground text-sm">Yes! Unlimited free invoices, quotes, receipts, and estimates. Forever. No credit card required.</p>
            </div>
            <div className="p-6 bg-muted rounded-xl">
              <h3 className="font-semibold mb-2">Do I need to create an account?</h3>
              <p className="text-muted-foreground text-sm">No account needed. Just enter your details, create your document, and download it instantly.</p>
            </div>
            <div className="p-6 bg-muted rounded-xl">
              <h3 className="font-semibold mb-2">Can I use InvoiceGen for my business?</h3>
              <p className="text-muted-foreground text-sm">Absolutely! Perfect for freelancers, small businesses, agencies, consultants, and professionals worldwide.</p>
            </div>
            <div className="p-6 bg-muted rounded-xl">
              <h3 className="font-semibold mb-2">What currencies does InvoiceGen support?</h3>
              <p className="text-muted-foreground text-sm">InvoiceGen works globally. Add any currency symbol to match your client's location.</p>
            </div>
            <div className="p-6 bg-muted rounded-xl">
              <h3 className="font-semibold mb-2">Can I convert a quote to an invoice?</h3>
              <p className="text-muted-foreground text-sm">Yes! Once your client accepts a quote, you can create an invoice for the same project.</p>
            </div>
            <div className="p-6 bg-muted rounded-xl">
              <h3 className="font-semibold mb-2">Is my data secure?</h3>
              <p className="text-muted-foreground text-sm">Your data stays on your device. We don't store any of your business or client information.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}