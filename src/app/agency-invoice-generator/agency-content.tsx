"use client";

import { motion } from "framer-motion"; 
import { 
  FileText, Star, ArrowRight,
  CheckCircle2, ZapIcon, Building2, Users, Megaphone, Palette, PenTool, Monitor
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

export function AgencyContent() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { openInvoice } = useInvoiceModal();

  const features = [
    { title: "60 seconds", desc: "Create and download your invoice in under a minute." },
    { title: "No account", desc: "No signup required. Just create and download." },
    { title: "Professional", desc: "Clean templates that impress clients." },
    { title: "Multiple clients", desc: "Easily manage different client invoices." },
  ];

  const stats = [
    { value: "50,000+", label: "Invoices created" },
    { value: "$2M+", label: "Invoiced value" },
    { value: "18 min", label: "Saved per invoice" },
    { value: "2.5x", label: "Faster payment" },
  ];

  const agencyTypes = [
    { icon: Megaphone, title: "Marketing Agencies", desc: "Digital marketing, SEO, PPC campaigns" },
    { icon: Palette, title: "Creative Agencies", desc: "Branding, design, video production" },
    { icon: Monitor, title: "Digital Agencies", desc: "Web development, app development" },
    { icon: PenTool, title: "Consulting Firms", desc: "Business, strategy, management" },
  ];

  const testimonials = [
    { name: "Marcus Johnson", role: "Digital Agency Owner", text: "Our agency creates 50+ invoices monthly. This tool is a lifesaver!", result: "Saved 15+ hours per week" },
    { name: "Lisa Thompson", role: "Marketing Director", text: "Clients always comment on how professional our invoices look.", result: "100% professional look" },
    { name: "David Park", role: "Creative Studio", text: "Finally, an invoice tool that matches our brand quality.", result: "Perfect brand match" },
  ];

  const faqs = [
    { q: "Can I use this for my agency?", a: "Absolutely! This agency invoice generator is perfect for marketing agencies, creative agencies, digital agencies, and consulting firms." },
    { q: "Can I add multiple line items?", a: "Yes! Add as many line items as you need with descriptions, quantities, rates, and HSN codes." },
    { q: "Is this really free?", a: "Yes, 100% free! No credit card, no signup, no limits. Create unlimited agency invoices for free." },
    { q: "Can I customize with our agency colors?", a: "Choose from 20+ professional themes to match your agency brand." },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <section className="pt-20 md:pt-32 pb-12 md:pb-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <AnimatedSection>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6 leading-[1.1]">
                  Create <span className="text-money">Agency</span> Invoices in <span className="text-money">60 Seconds</span>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <p className="text-base md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  Professional invoices for marketing, creative, and digital agencies. No signup required.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.2}>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
                  <Button variant="cta" size="lg" className="gap-2 px-6 md:px-8 py-3 md:py-4 text-sm md:text-base rounded-lg" onClick={openInvoice}>
                    <ZapIcon className="w-4 h-4 md:w-5 md:h-5" />
                    Create Free Invoice
                  </Button>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-muted-foreground mt-6 md:mt-8 justify-center lg:justify-start">
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-money" /> No credit card</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-money" /> No account</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-money" /> Unlimited free</span>
                </div>
              </AnimatedSection>
            </div>
            <div className="order-1 lg:order-2 relative mx-auto lg:mx-0 max-w-md lg:max-w-none">
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} whileHover={{ y: -8 }} className="relative z-10">
                <div className="bg-card rounded-lg border border-border shadow-[0_30px_60px_rgba(0,0,0,0.12)] p-4 md:p-8 -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex justify-between items-start mb-4 md:mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-1 md:mb-2">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary flex items-center justify-center">
                          <Building2 className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-lg md:text-xl">INVOICE</span>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground">#INV-2026-0001</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm md:text-base">Your Agency</p>
                      <p className="text-xs md:text-sm text-muted-foreground">agency@email.com</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-end mb-4 md:mb-8">
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground mb-1">Bill To</p>
                      <p className="font-medium text-sm md:text-base">Client Company</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs md:text-sm text-muted-foreground">Amount Due</p>
                      <p className="text-2xl md:text-3xl font-bold text-money">$5,000</p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-3 md:pt-4">
                    <div className="flex justify-between py-1.5 md:py-2 text-xs md:text-sm font-medium"><span>Description</span><span>Amount</span></div>
                    <div className="flex justify-between py-1.5 md:py-2 text-xs md:text-sm"><span>Marketing Campaign</span><span>$5,000</span></div>
                  </div>
                  <div className="flex justify-end mt-4">
                    <Button variant="cta" size="sm" className="gap-2" onClick={openInvoice}>
                      <ZapIcon className="w-4 h-4" />Create Invoice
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

      <section className="py-12 md:py-16 px-6 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (<AnimatedSection key={i} delay={i * 0.1}><div className="text-center"><p className="text-3xl md:text-4xl font-bold">{stat.value}</p><p className="text-sm text-muted-foreground mt-2">{stat.label}</p></div></AnimatedSection>))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Perfect for Every Type of Agency</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Whether you run a marketing agency, creative studio, or consulting firm.</p>
            </div>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {agencyTypes.map((type, i) => (<AnimatedSection key={i} delay={i * 0.1}><Card className="p-6 h-full"><CardContent><type.icon className="w-10 h-10 text-cta mb-4" /><h3 className="font-semibold text-lg mb-2">{type.title}</h3><p className="text-sm text-muted-foreground">{type.desc}</p></CardContent></Card></AnimatedSection>))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="mb-12 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything your agency needs</h2>
              <p className="text-muted-foreground">Create professional invoices quickly.</p>
            </div>
          </AnimatedSection>
          <div className="space-y-0">
            {features.map((f, i) => (<AnimatedSection key={i} delay={i * 0.1}><div className={`py-8 border-t border-border flex flex-col md:flex-row gap-4 md:items-center ${i === features.length - 1 ? 'border-b' : ''}`}><div className="md:w-1/3"><h3 className="text-2xl font-bold">{f.title}</h3></div><div className="md:w-2/3"><p className="text-muted-foreground text-lg">{f.desc}</p></div></div></AnimatedSection>))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="mb-12 text-center"><h2 className="text-3xl md:text-4xl font-bold mb-4">What agency owners are saying</h2></div>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (<AnimatedSection key={i} delay={i * 0.1}><Card className="p-6 h-full"><CardContent><div className="flex gap-1 mb-4">{[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div><p className="text-muted-foreground mb-4">"{t.text}"</p><div className="pt-4 border-t border-border"><p className="font-medium">{t.name}</p><p className="text-sm text-muted-foreground">{t.role}</p><p className="text-sm text-money font-medium mt-1">→ {t.result}</p></div></CardContent></Card></AnimatedSection>))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 md:px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to get paid?</h2>
            <p className="text-primary-foreground/70 mb-10 text-lg max-w-xl mx-auto">Your first agency invoice is 60 seconds away.</p>
            <Button variant="money" size="lg" className="gap-2 px-12 py-5 text-lg rounded-lg" onClick={openInvoice}><ZapIcon className="w-5 h-5" />Create Free Invoice</Button>
            <p className="text-sm text-primary-foreground/60 mt-6 flex items-center justify-center gap-2"><CheckCircle2 className="w-4 h-4" />No credit card • No account • Unlimited free</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="mb-12 text-center"><h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2><p className="text-muted-foreground">Common questions about agency invoices</p></div>
          </AnimatedSection>
          <div className="space-y-4">
            {faqs.map((faq, i) => (<AnimatedSection key={i} delay={i * 0.05}><div className="border-b border-border pb-4 cursor-pointer" onClick={() => setActiveFaq(activeFaq === i ? null : i)}><div className="flex justify-between items-center"><h3 className="font-medium">{faq.q}</h3><ArrowRight className={`w-4 h-4 text-muted-foreground transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} /></div>{activeFaq === i && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 text-muted-foreground">{faq.a}</motion.p>}</div></AnimatedSection>))}
          </div>
        </div>
      </section>
    </main>
  );
}
