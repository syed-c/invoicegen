"use client";

import { motion } from "framer-motion";
import { 
  FileText, Download, Star, ArrowRight, Play,
  CheckCircle2, ZapIcon
} from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";
import { useState } from "react";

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

interface InvoiceGeneratorPageProps {
  pageTitle: string;
  pageSubtitle: string;
  heroHighlight: string;
  features: { title: string; desc: string }[];
  seoContent?: { title: string; content: React.ReactNode }[];
}

export default function InvoiceGeneratorPage({
  pageTitle,
  pageSubtitle,
  heroHighlight,
  features,
  seoContent = []
}: InvoiceGeneratorPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { value: "50,000+", label: "Invoices created" },
    { value: "$2M+", label: "Invoiced value" },
    { value: "18 min", label: "Saved per invoice" },
    { value: "2.5x", label: "Faster payment" },
  ];

  const testimonials = [
    { name: "Priya Sharma", role: "Freelance Designer", text: "First invoice I sent? Client paid the same day.", result: "Got paid in 4 hours" },
    { name: "Rahul Mehta", role: "Small Business Owner", text: "Spent 20 minutes in Word. This tool: 45 seconds.", result: "Saved 19 min per invoice" },
    { name: "Ananya Patel", role: "Content Writer", text: "Sent my first invoice during a coffee break.", result: "First invoice in 45 sec" },
  ];

  const faqs = [
    { q: "Is this invoice generator free to use?", a: "Yes! Create and download invoices completely free. No hidden charges, no credit card required." },
    { q: "Do I need to create an account?", a: "No account needed. Use our invoice generator without signup - just open, create, and download instantly." },
    { q: "Can I download invoices as PDF?", a: "Absolutely! One click downloads your invoice as a professional PDF, ready to email immediately." },
    { q: "Is my data secure?", a: "Your data stays in your browser only. We don't store any information on our servers." },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero - Split Layout */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <AnimatedSection>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                  {pageTitle} in{" "}
                  <span className="text-money">{heroHighlight}</span>
                </h1>
              </AnimatedSection>
              
              <AnimatedSection delay={0.1}>
                <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
                  {pageSubtitle}
                </p>
              </AnimatedSection>
              
              <AnimatedSection delay={0.2}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="cta" size="lg" className="gap-2 px-8 py-4 text-base rounded-lg">
                    <ZapIcon className="w-5 h-5" />
                    Create Free Invoice
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2 px-8 py-4">
                    <Play className="w-4 h-4" />
                    See how it works
                  </Button>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mt-8">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-money" /> No credit card
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-money" /> No account
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-money" /> Free forever
                  </span>
                </div>
              </AnimatedSection>
            </div>

            <div className="order-1 lg:order-2 relative">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ y: -8 }}
                className="relative z-10"
              >
                <div className="bg-card rounded-lg border border-border shadow-[0_30px_60px_rgba(0,0,0,0.12)] p-8 -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                          <FileText className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-xl">INVOICE</span>
                      </div>
                      <p className="text-sm text-muted-foreground">#INV-2026-0001</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">Your Business</p>
                      <p className="text-sm text-muted-foreground">your@email.com</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Bill To</p>
                      <p className="font-medium">Client Company</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Amount Due</p>
                      <p className="text-3xl font-bold text-money">₹1,50,000</p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between py-2 text-sm font-medium">
                      <span>Description</span>
                      <span>Amount</span>
                    </div>
                    <div className="flex justify-between py-2 text-sm">
                      <span>Services Rendered</span>
                      <span>₹1,25,000</span>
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
              
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-money/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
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

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="mb-16 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why use our invoice generator</h2>
              <p className="text-muted-foreground">Everything you need to create professional invoices quickly.</p>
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

      {/* Custom SEO Content */}
      {seoContent.map((section, idx) => (
        <section key={idx} className="py-24 px-6 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4">
                <AnimatedSection>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{section.title}</h2>
                </AnimatedSection>
              </div>
              <div className="lg:col-span-8">
                <AnimatedSection delay={0.1}>
                  {section.content}
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to get started?</h2>
            <p className="text-primary-foreground/70 mb-10 text-lg">
              Create your first invoice in 60 seconds. No account required.
            </p>
            <Button variant="money" size="lg" className="gap-2 px-12 py-5 text-lg rounded-lg">
              <ZapIcon className="w-5 h-5" />
              Create Free Invoice
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">InvoiceGen</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 InvoiceGen. Built for Indian freelancers.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
