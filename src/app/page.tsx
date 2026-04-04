"use client";

import { motion } from "framer-motion"; 
import { 
  FileText, Download, Star, ArrowRight, Play,
  CheckCircle2, ZapIcon
} from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";
import { useState } from "react";
import { useInvoiceModal } from "@/components/invoice-modal-provider";

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { openInvoice } = useInvoiceModal();

  const features = [
    { title: "60 seconds", desc: "From opening the page to sending your invoice. That's it." },
    { title: "No account", desc: "No signup, no email, no friction. Just create and download." },
    { title: "Professional", desc: "Clean templates that make clients take you seriously." },
    { title: "Global ready", desc: "Accept payments from clients anywhere in the world." },
  ];

  const stats = [
    { value: "50,000+", label: "Invoices created" },
    { value: "$2M+", label: "Invoiced value" },
    { value: "18 min", label: "Saved per invoice" },
    { value: "2.5x", label: "Faster payment" },
  ];

  const steps = [
    { step: "01", title: "Enter your business details", desc: "Add your business name, address, and payment details." },
    { step: "02", title: "Add your client's information", desc: "Include your client's name, company, and email address." },
    { step: "03", title: "List services or products", desc: "Add line items - description, quantity, and rate." },
    { step: "04", title: "Download and send", desc: "One click to download your invoice as PDF. Send it instantly." },
  ];

  const testimonials = [
    { name: "Sarah Mitchell", role: "Freelance Designer, NYC", text: "First invoice I sent? Client paid the same day.", result: "Got paid in 4 hours" },
    { name: "James Chen", role: "Small Business Owner", text: "Spent 20 minutes in Word. This tool: 45 seconds.", result: "Saved 19 min per invoice" },
    { name: "Emily Rodriguez", role: "Content Writer", text: "Sent my first invoice during a coffee break.", result: "First invoice in 45 sec" },
  ];

  const faqs = [
    { 
      q: "Is this invoice generator really free?", 
      a: "Yes! You can create and download invoices, quotes, receipts, and estimates completely free. There are no hidden charges - generate unlimited documents without any payment."
    },
    { 
      q: "Do I need to create an account to use this invoice generator?", 
      a: "No account needed. Our free invoice generator works without signup - just open the tool, fill in your details, and download your document instantly."
    },
    { 
      q: "Can I download invoices as PDF?", 
      a: "Absolutely! All invoices, quotes, receipts, and estimates can be downloaded instantly as professional PDF documents ready to send to clients."
    },
    { 
      q: "How do I create an invoice online?", 
      a: "Creating an invoice online is simple: enter your business details, add client's information, list services with prices, add any taxes, download as PDF and send to your client."
    },
    { 
      q: "Is this invoice generator suitable for freelancers and businesses?", 
      a: "Yes! This is a perfect invoice generator for freelancers, small businesses, agencies, consultants, and professionals across all industries worldwide."
    },
    { 
      q: "Where is my data stored? Is it secure?", 
      a: "Your data stays in your browser only. We don't store any of your information on our servers. Complete privacy - everything is processed locally."
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero - Split Layout */}
      <section className="pt-20 md:pt-32 pb-12 md:pb-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
            {/* Left - Text */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <AnimatedSection>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-4 md:mb-8 leading-[1.1]">
                  Create your first invoice in{" "}
                  <span className="text-money">60 seconds</span>
                </h1>
              </AnimatedSection>
              
              <AnimatedSection delay={0.1}>
                <p className="text-base md:text-xl text-muted-foreground mb-6 md:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  No account needed. No learning curve. 
                  Just fill in the blanks, download, and send.
                </p>
              </AnimatedSection>
              
              <AnimatedSection delay={0.2}>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
                  <Button variant="cta" size="lg" className="gap-2 px-6 md:px-8 py-3 md:py-4 text-sm md:text-base rounded-lg" onClick={openInvoice}>
                    <ZapIcon className="w-4 h-4 md:w-5 md:h-5" />
                    Create Free Invoice
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2 px-6 md:px-8 py-3 md:py-4 text-sm md:text-base" onClick={openInvoice}>
                    <Play className="w-4 h-4" />
                    See how it works
                  </Button>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-muted-foreground mt-6 md:mt-8 justify-center lg:justify-start">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-money" /> No credit card
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-money" /> No account
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-money" /> Unlimited free
                  </span>
                </div>
              </AnimatedSection>
            </div>

            {/* Right - Invoice Card with offset */}
            <div className="order-1 lg:order-2 relative mx-auto lg:mx-0 max-w-md lg:max-w-none">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ y: -8 }}
                className="relative z-10"
              >
                <div className="bg-card rounded-lg border border-border shadow-[0_30px_60px_rgba(0,0,0,0.12)] p-4 md:p-8 -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex justify-between items-start mb-4 md:mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-1 md:mb-2">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary flex items-center justify-center">
                          <FileText className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-lg md:text-xl">INVOICE</span>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground">#INV-2026-0001</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm md:text-base">Your Business</p>
                      <p className="text-xs md:text-sm text-muted-foreground">your@email.com</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-end mb-4 md:mb-8">
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground mb-1">Bill To</p>
                      <p className="font-medium text-sm md:text-base">Client Company</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs md:text-sm text-muted-foreground">Amount Due</p>
                      <p className="text-2xl md:text-3xl font-bold text-money">₹1,50,000</p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-3 md:pt-4">
                    <div className="flex justify-between py-1.5 md:py-2 text-xs md:text-sm font-medium">
                      <span>Description</span>
                      <span>Amount</span>
                    </div>
                    <div className="flex justify-between py-1.5 md:py-2 text-xs md:text-sm">
                      <span>Website Development</span>
                      <span>₹1,25,000</span>
                    </div>
                    <div className="flex justify-between py-1.5 md:py-2 text-xs md:text-sm text-muted-foreground">
                      <span>GST (18%)</span>
                      <span>₹22,500</span>
                    </div>
                  </div>
                  <div className="flex justify-end mt-6">
                    <Button variant="cta" className="gap-2">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </motion.div>
              
              {/* Decorative offset element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-money/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Full width */}
      <section className="py-16 px-6 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-left">
                  <p className="text-3xl md:text-4xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What is an Invoice - Split Layout */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">What is an Invoice?</h2>
                <p className="text-muted-foreground">A formal document requesting payment for goods or services.</p>
              </AnimatedSection>
            </div>
            <div className="lg:col-span-8">
              <AnimatedSection delay={0.1}>
                <div className="prose prose-lg text-muted-foreground">
                  <p>
                    An invoice is a formal document used to request payment from a client for goods or services provided. 
                    It serves as a legal record of the transaction and includes essential details like:
                  </p>
                  <ul className="list-disc pl-6 mt-4 space-y-2">
                    <li>Your business name and contact information</li>
                    <li>Client details and billing address</li>
                    <li>Description of services or products provided</li>
                    <li>Pricing, quantities, and totals</li>
                    <li>Applicable taxes (like GST for India)</li>
                    <li>Payment terms and due date</li>
                  </ul>
                  <p className="mt-4">
                    Using an online invoice generator helps freelancers and businesses create professional, 
                    accurate invoices quickly without manual formatting.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* How to Create Invoice - Horizontal Steps */}
      <section id="how-it-works" className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How to Create an Invoice Online</h2>
              <p className="text-muted-foreground">Follow these simple steps to create professional invoices in seconds</p>
            </AnimatedSection>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="relative p-6 bg-card rounded-lg border border-border h-full">
                  <span className="text-6xl font-bold text-money/20 absolute top-4 right-4">{item.step}</span>
                  <h3 className="font-semibold text-lg mb-2 relative z-10">{item.title}</h3>
                  <p className="text-sm text-muted-foreground relative z-10">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Who Should Use - Split Layout */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Who Should Use This Invoice Generator?</h2>
                <p className="text-muted-foreground">Perfect for professionals who need quick, professional invoicing.</p>
              </AnimatedSection>
            </div>
            <div className="lg:col-span-7">
              <AnimatedSection delay={0.1}>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Freelancers needing quick invoices",
                    "Small business owners",
                    "Consultants and service providers",
                    "Agencies handling client projects",
                    "Writers, designers, developers",
                    "Small agencies and consultancies",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-money flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Alternating Layout */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="mb-16 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need. Nothing you don't.</h2>
              <p className="text-muted-foreground">Built for freelancers who want to get paid, not learn software.</p>
            </div>
          </AnimatedSection>

          <div className="space-y-0">
            {features.map((f, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className={`py-8 border-t border-border flex flex-col md:flex-row gap-6 md:items-center ${i === features.length - 1 ? 'border-b' : ''}`}>
                  <div className="md:w-1/3">
                    <h3 className="text-2xl font-bold">{f.title}</h3>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-muted-foreground text-lg">{f.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What users are saying</h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Card className="p-6 h-full">
                  <CardContent>
                    <div className="flex gap-1 mb-4">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <p className="text-muted-foreground mb-4">"{t.text}"</p>
                    <div className="pt-4 border-t border-border">
                      <p className="font-medium">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                      <p className="text-sm text-money font-medium mt-1">→ {t.result}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="mb-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Common questions about our free invoice generator</p>
            </div>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div 
                  className="border-b border-border pb-4 cursor-pointer"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">{faq.q}</h3>
                    <ArrowRight className={`w-4 h-4 text-muted-foreground transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
                  </div>
                  {activeFaq === i && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-3 text-muted-foreground"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to get paid?</h2>
            <p className="text-primary-foreground/70 mb-10 text-lg max-w-xl mx-auto">
              Your first invoice is 60 seconds away. No account. No commitment.
            </p>
            <Button variant="money" size="lg" className="gap-2 px-12 py-5 text-lg rounded-lg" onClick={openInvoice}>
              <ZapIcon className="w-5 h-5" />
              Create Free Invoice
            </Button>
            <p className="text-sm text-primary-foreground/60 mt-6 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              No credit card • No account • Unlimited free
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
    </main>
  );
}
