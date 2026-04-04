"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, ChevronRight, ChevronLeft, Check, Download, 
  Palette, User, Building2, Users, FileText,
  Plus, Trash2, Eye, Sparkles, Briefcase, Camera, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui";

export type InvoiceType = "freelancer" | "agency" | "business" | "consultant" | "creator";

export type InvoiceTheme = {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  textColor: string;
};

export const invoiceThemes: InvoiceTheme[] = [
  { id: "midnight", name: "Midnight Black", primary: "#0f0f0f", secondary: "#1a1a1a", accent: "#666666", background: "#ffffff", textColor: "#1a1a1a" },
  { id: "ocean", name: "Ocean Deep", primary: "#0369a1", secondary: "#0ea5e9", accent: "#38bdf8", background: "#f0f9ff", textColor: "#0c4a6e" },
  { id: "emerald", name: "Emerald Pro", primary: "#047857", secondary: "#059669", accent: "#34d399", background: "#ecfdf5", textColor: "#064e3b" },
  { id: "sunset", name: "Sunset Glow", primary: "#c2410c", secondary: "#ea580c", accent: "#fb923c", background: "#fff7ed", textColor: "#7c2d12" },
  { id: "violet", name: "Violet Premium", primary: "#5b21b6", secondary: "#7c3aed", accent: "#a78bfa", background: "#f5f3ff", textColor: "#4c1d95" },
  { id: "rose", name: "Rose Gold", primary: "#be185d", secondary: "#db2777", accent: "#f472b6", background: "#fff1f2", textColor: "#831843" },
  { id: "slate", name: "Slate Pro", primary: "#1e293b", secondary: "#334155", accent: "#64748b", background: "#f8fafc", textColor: "#0f172a" },
  { id: "amber", name: "Amber Luxe", primary: "#b45309", secondary: "#d97706", accent: "#fbbf24", background: "#fffbeb", textColor: "#78350f" },
  { id: "minimal", name: "Minimal White", primary: "#000000", secondary: "#333333", accent: "#999999", background: "#ffffff", textColor: "#111111" },
  { id: "studio", name: "Studio Gray", primary: "#18181b", secondary: "#27272a", accent: "#71717a", background: "#fafafa", textColor: "#09090b" },
  { id: "dark", name: "Dark Mode", primary: "#ffffff", secondary: "#a1a1aa", accent: "#a1a1aa", background: "#18181b", textColor: "#fafafa" },
  { id: "royal", name: "Royal Blue", primary: "#1e3a8a", secondary: "#3b82f6", accent: "#60a5fa", background: "#eff6ff", textColor: "#1e3a8a" },
  { id: "forest", name: "Forest Green", primary: "#14532d", secondary: "#22c55e", accent: "#4ade80", background: "#f0fdf4", textColor: "#14532d" },
  { id: "crimson", name: "Crimson Red", primary: "#7f1d1d", secondary: "#dc2626", accent: "#f87171", background: "#fef2f2", textColor: "#7f1d1d" },
  { id: "purple", name: "Purple Night", primary: "#581c87", secondary: "#9333ea", accent: "#c084fc", background: "#faf5ff", textColor: "#581c87" },
  { id: "gold", name: "Gold Premium", primary: "#78350f", secondary: "#d97706", accent: "#fbbf24", background: "#fffbeb", textColor: "#78350f" },
  { id: "teal", name: "Teal Ocean", primary: "#134e4a", secondary: "#14b8a6", accent: "#5eead4", background: "#f0fdfa", textColor: "#134e4a" },
  { id: "navy", name: "Navy Blue", primary: "#1e293b", secondary: "#3b82f6", accent: "#60a5fa", background: "#f8fafc", textColor: "#1e3a8a" },
  { id: "coral", name: "Coral Sunset", primary: "#9a3412", secondary: "#f97316", accent: "#fb923c", background: "#fff7ed", textColor: "#9a3412" },
  { id: "monochrome", name: "Monochrome", primary: "#262626", secondary: "#525252", accent: "#a3a3a3", background: "#f5f5f5", textColor: "#262626" },
];

export interface InvoiceData {
  type: InvoiceType;
  theme: InvoiceTheme;
  userInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    gstin: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
  };
  clientInfo: {
    name: string;
    company: string;
    email: string;
    address: string;
    city: string;
    state: string;
    gstin: string;
  };
  invoiceDetails: {
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
  };
  items: {
    description: string;
    quantity: number;
    rate: number;
    hsnCode: string;
  }[];
  notes: string;
  taxRate: number;
}

const initialData: InvoiceData = {
  type: "freelancer",
  theme: invoiceThemes[0],
  userInfo: {
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    gstin: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
  },
  clientInfo: {
    name: "",
    company: "",
    email: "",
    address: "",
    city: "",
    state: "",
    gstin: "",
  },
  invoiceDetails: {
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  },
  items: [{ description: "", quantity: 1, rate: 0, hsnCode: "" }],
  notes: "",
  taxRate: 0,
};

interface InvoiceFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InvoiceForm({ isOpen, onClose }: InvoiceFormProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<InvoiceData>(initialData);
  const [isGenerating, setIsGenerating] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const totalSteps = 5;

  const updateData = (field: string, value: any) => {
    const keys = field.split(".");
    setData((prev) => {
      const newData = { ...prev };
      let current: any = newData;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  const addItem = () => {
    setData((prev) => ({
      ...prev,
      items: [...prev.items, { description: "", quantity: 1, rate: 0, hsnCode: "" }],
    }));
  };

  const removeItem = (index: number) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const updateItem = (index: number, field: string, value: any) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const calculateSubtotal = () => {
    return data.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  };

  const calculateTax = () => {
    return (calculateSubtotal() * data.taxRate) / 100;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleDownloadPDF = useCallback(async () => {
    if (!invoiceRef.current) return;
    
    setIsGenerating(true);
    
    try {
      const html2pdfLib = (await import("html2pdf.js")).default;
      
      const element = invoiceRef.current;
      const invoiceNum = data.invoiceDetails.invoiceNumber || "invoice";
      
      const opt = {
        margin: 0,
        filename: `${invoiceNum}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      await html2pdfLib().set(opt).from(element).save();
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  }, [data.invoiceDetails.invoiceNumber]);

  const typeConfig = {
    freelancer: { label: "Freelancer", icon: User, desc: "For independent professionals" },
    agency: { label: "Agency", icon: Building2, desc: "For agencies and teams" },
    business: { label: "Business", icon: Briefcase, desc: "For companies and LLCs" },
    consultant: { label: "Consultant", icon: TrendingUp, desc: "For consultants and advisors" },
    creator: { label: "Creator", icon: Camera, desc: "For artists and content creators" },
  };

  const steps = [
    { num: 1, title: "Type", icon: FileText },
    { num: 2, title: "Theme", icon: Palette },
    { num: 3, title: "Your Info", icon: User },
    { num: 4, title: "Items", icon: Users },
    { num: 5, title: "Preview", icon: Eye },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/90 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full h-full md:h-auto md:max-h-[90vh] md:max-w-5xl bg-card border border-border md:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-3 md:p-5 border-b border-border bg-muted/20 shrink-0">
              <div>
                <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 md:w-5 h-5 text-cta" />
                  Create Invoice
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground">Step {step} of {totalSteps}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 md:p-2.5 hover:bg-muted rounded-xl transition-all"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            <div className="hidden md:flex items-center gap-1 p-4 border-b border-border bg-muted/10 overflow-x-auto">
              {steps.map((s, i) => (
                <button
                  key={s.num}
                  onClick={() => step > s.num && setStep(s.num)}
                  disabled={s.num > step}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                    step === s.num
                      ? "bg-cta text-white"
                      : step > s.num
                      ? "bg-primary/10 text-primary cursor-pointer hover:bg-primary/20"
                      : "text-muted-foreground/60 cursor-not-allowed"
                  }`}
                >
                  {step > s.num ? <Check className="w-3.5 h-3.5" /> : <s.icon className="w-3.5 h-3.5" />}
                  {s.title}
                </button>
              ))}
            </div>

            {/* Mobile step indicator */}
            <div className="md:hidden flex items-center justify-center gap-2 px-4 py-2 border-b border-border bg-muted/10">
              {steps.map((s) => (
                <div
                  key={s.num}
                  className={`h-1.5 rounded-full transition-all ${
                    step === s.num ? "bg-cta w-6" : step > s.num ? "bg-cta/50 w-3" : "bg-muted w-3"
                  }`}
                />
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-5">
                  <div className="text-center mb-4 md:mb-6">
                    <h3 className="text-lg md:text-2xl font-bold mb-2">What type of invoice?</h3>
                    <p className="text-sm text-muted-foreground">Choose the best fit</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3">
                    {(Object.entries(typeConfig) as [InvoiceType, typeof typeConfig[InvoiceType]][]).map(([id, config]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          const newData = { ...data, type: id };
                          setData(newData);
                        }}
                        className={`p-3 md:p-5 rounded-xl border-2 text-left transition-all ${
                          data.type === id
                            ? "border-cta bg-cta/5"
                            : "border-border hover:border-cta/50"
                        }`}
                      >
                        <config.icon className={`w-6 h-6 md:w-7 md:h-7 mb-1 md:mb-2 ${data.type === id ? "text-cta" : "text-muted-foreground"}`} />
                        <p className="font-semibold text-sm md:text-base">{config.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 hidden sm:block">{config.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-5">
                  <div className="text-center mb-4 md:mb-6">
                    <h3 className="text-lg md:text-2xl font-bold mb-2">Pick your style</h3>
                    <p className="text-sm text-muted-foreground">Colors that match your brand</p>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 md:gap-3">
                    {invoiceThemes.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          const newData = { ...data, theme: { ...theme } };
                          console.log("Setting theme, new data:", newData.theme?.id);
                          setData(newData);
                        }}
                        className={`p-2 md:p-3 rounded-xl border-2 transition-all ${
                          data.theme?.id === theme.id
                            ? "border-cta bg-cta/10"
                            : "border-border hover:border-cta/50"
                        }`}
                      >
                        <div className="rounded-lg h-10 md:h-14 mb-1 md:mb-2 flex items-end justify-center gap-1 p-1 md:p-2" style={{ backgroundColor: theme.background }}>
                          <div className="w-3 h-3 md:w-5 md:h-5 rounded-full" style={{ backgroundColor: theme.primary }} />
                          <div className="w-3 h-3 md:w-5 md:h-5 rounded-full" style={{ backgroundColor: theme.secondary }} />
                          <div className="w-3 h-3 md:w-5 md:h-5 rounded-full" style={{ backgroundColor: theme.accent }} />
                        </div>
                        <p className="text-xs font-medium truncate">{theme.name}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-5">
                  <div className="text-center mb-4 md:mb-6">
                    <h3 className="text-lg md:text-2xl font-bold mb-2">Your details</h3>
                    <p className="text-sm text-muted-foreground">Information on your invoice</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium mb-1.5 block">Name / Business Name *</label>
                      <input
                        type="text"
                        value={data.userInfo.name}
                        onChange={(e) => updateData("userInfo.name", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="Your Name or Business"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Email</label>
                      <input
                        type="email"
                        value={data.userInfo.email}
                        onChange={(e) => updateData("userInfo.email", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Phone</label>
                      <input
                        type="tel"
                        value={data.userInfo.phone}
                        onChange={(e) => updateData("userInfo.phone", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium mb-1.5 block">Address (Optional)</label>
                      <input
                        type="text"
                        value={data.userInfo.address}
                        onChange={(e) => updateData("userInfo.address", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="Street address"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">City</label>
                      <input
                        type="text"
                        value={data.userInfo.city}
                        onChange={(e) => updateData("userInfo.city", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="Mumbai"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">State</label>
                      <input
                        type="text"
                        value={data.userInfo.state}
                        onChange={(e) => updateData("userInfo.state", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="Maharashtra"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">GSTIN (Optional)</label>
                      <input
                        type="text"
                        value={data.userInfo.gstin}
                        onChange={(e) => updateData("userInfo.gstin", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="27AABCU9603R1ZM"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Tax Rate %</label>
                      <input
                        type="number"
                        value={data.taxRate}
                        onChange={(e) => updateData("taxRate", parseFloat(e.target.value) || 0)}
                        className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  
                  <div className="border-t border-border pt-4 md:pt-5 mt-4 md:mt-5">
                    <h4 className="font-semibold mb-3 md:mb-4 flex items-center gap-2 text-sm md:text-base">
                      <Building2 className="w-4 h-4" />
                      Bank Details (Optional)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Bank Name</label>
                        <input
                          type="text"
                          value={data.userInfo.bankName}
                          onChange={(e) => updateData("userInfo.bankName", e.target.value)}
                          className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                          placeholder="HDFC Bank"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Account Number</label>
                        <input
                          type="text"
                          value={data.userInfo.accountNumber}
                          onChange={(e) => updateData("userInfo.accountNumber", e.target.value)}
                          className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                          placeholder="1234567890"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">IFSC Code</label>
                        <input
                          type="text"
                          value={data.userInfo.ifscCode}
                          onChange={(e) => updateData("userInfo.ifscCode", e.target.value)}
                          className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                          placeholder="HDFC0001234"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 md:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Client Details</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Client Name *</label>
                          <input
                            type="text"
                            value={data.clientInfo.name}
                            onChange={(e) => updateData("clientInfo.name", e.target.value)}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                            placeholder="Client Name"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Company (Optional)</label>
                          <input
                            type="text"
                            value={data.clientInfo.company}
                            onChange={(e) => updateData("clientInfo.company", e.target.value)}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                            placeholder="Company Name"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Email</label>
                          <input
                            type="email"
                            value={data.clientInfo.email}
                            onChange={(e) => updateData("clientInfo.email", e.target.value)}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                            placeholder="client@company.com"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Address (Optional)</label>
                          <input
                            type="text"
                            value={data.clientInfo.address}
                            onChange={(e) => updateData("clientInfo.address", e.target.value)}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                            placeholder="Client address"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-sm font-medium mb-1.5 block">City</label>
                            <input
                              type="text"
                              value={data.clientInfo.city}
                              onChange={(e) => updateData("clientInfo.city", e.target.value)}
                              className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                              placeholder="City"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1.5 block">State</label>
                            <input
                              type="text"
                              value={data.clientInfo.state}
                              onChange={(e) => updateData("clientInfo.state", e.target.value)}
                              className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                              placeholder="State"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Invoice Details</h3>
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-sm font-medium mb-1.5 block">Invoice Number</label>
                            <input
                              type="text"
                              value={data.invoiceDetails.invoiceNumber}
                              onChange={(e) => updateData("invoiceDetails.invoiceNumber", e.target.value)}
                              className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1.5 block">Date</label>
                            <input
                              type="date"
                              value={data.invoiceDetails.invoiceDate}
                              onChange={(e) => updateData("invoiceDetails.invoiceDate", e.target.value)}
                              className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Due Date</label>
                          <input
                            type="date"
                            value={data.invoiceDetails.dueDate}
                            onChange={(e) => updateData("invoiceDetails.dueDate", e.target.value)}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all text-base"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Notes (Optional)</label>
                          <textarea
                            value={data.notes}
                            onChange={(e) => updateData("notes", e.target.value)}
                            className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-border bg-background focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none transition-all resize-none text-base"
                            rows={2}
                            placeholder="Payment terms, thank you note..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 md:pt-5 mt-4 md:mt-5">
                    <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Line Items</h3>
                    <div className="space-y-2 overflow-x-auto">
                      <div className="hidden md:grid grid-cols-12 gap-2 text-xs font-medium text-muted-foreground px-2">
                        <div className="col-span-5">Description</div>
                        <div className="col-span-2 text-center">HSN</div>
                        <div className="col-span-1 text-center">Qty</div>
                        <div className="col-span-2 text-right">Rate</div>
                        <div className="col-span-2 text-right">Amount</div>
                      </div>
                      {data.items.map((item, index) => (
                        <div key={index} className="grid grid-cols-4 md:grid-cols-12 gap-2 items-center">
                          <div className="col-span-4 md:col-span-5">
                            <label className="text-xs text-muted-foreground md:hidden mb-1 block">Description</label>
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) => updateItem(index, "description", e.target.value)}
                              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background focus:border-cta focus:outline-none text-sm"
                              placeholder="Service or product"
                            />
                          </div>
                          <div className="col-span-1 md:col-span-2">
                            <label className="text-xs text-muted-foreground md:hidden mb-1 block text-center">HSN</label>
                            <input
                              type="text"
                              value={item.hsnCode}
                              onChange={(e) => updateItem(index, "hsnCode", e.target.value)}
                              className="w-full px-2 py-2.5 rounded-lg border border-border bg-background focus:border-cta focus:outline-none text-sm text-center"
                              placeholder="HSN"
                            />
                          </div>
                          <div className="col-span-1 md:col-span-1">
                            <label className="text-xs text-muted-foreground md:hidden mb-1 block text-center">Qty</label>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateItem(index, "quantity", parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-2.5 rounded-lg border border-border bg-background focus:border-cta focus:outline-none text-sm text-center"
                              min="1"
                            />
                          </div>
                          <div className="col-span-1 md:col-span-2">
                            <label className="text-xs text-muted-foreground md:hidden mb-1 block text-right">Rate</label>
                            <input
                              type="number"
                              value={item.rate}
                              onChange={(e) => updateItem(index, "rate", parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-2.5 rounded-lg border border-border bg-background focus:border-cta focus:outline-none text-sm text-right"
                              min="0"
                              step="0.01"
                            />
                          </div>
                          <div className="col-span-1 md:col-span-2 flex items-center gap-1">
                            <span className="text-sm font-medium flex-1 text-right hidden md:block">
                              ₹{(item.quantity * item.rate).toLocaleString("en-IN")}
                            </span>
                            <label className="text-xs text-muted-foreground md:hidden mb-1 block text-right">Total</label>
                            <span className="text-sm font-medium md:hidden">
                              ₹{(item.quantity * item.rate).toLocaleString("en-IN")}
                            </span>
                            <button
                              onClick={() => removeItem(index)}
                              disabled={data.items.length === 1}
                              className="p-1.5 text-muted-foreground hover:text-red-500 transition-colors disabled:opacity-30"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={addItem}
                      className="mt-3 flex items-center gap-2 text-sm text-cta hover:text-cta/80 transition-colors font-medium"
                    >
                      <Plus className="w-4 h-4" /> Add Item
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3 md:space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg md:text-xl font-bold">Preview</h3>
                      <p className="text-sm text-muted-foreground">Review before downloading</p>
                    </div>
                    <Button 
                      variant="cta" 
                      onClick={handleDownloadPDF} 
                      disabled={isGenerating}
                      className="gap-2 text-sm md:text-base"
                    >
                      <Download className="w-4 h-4" />
                      {isGenerating ? "Generating..." : "Download PDF"}
                    </Button>
                  </div>
                  
                  <div className="border border-border rounded-xl overflow-hidden shadow-lg mx-0">
                    <InvoicePreview data={data} ref={invoiceRef} />
                  </div>
                </motion.div>
              )}
            </div>

            <div className="flex items-center justify-between p-3 md:p-5 border-t border-border bg-muted/20 gap-3">
              <button
                onClick={() => step > 1 && setStep(step - 1)}
                disabled={step === 1}
                className="flex items-center gap-1.5 md:gap-2 px-4 md:px-5 py-2.5 rounded-xl border border-border hover:bg-muted transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm md:text-base"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
              
              {step < totalSteps ? (
                <Button variant="cta" onClick={() => setStep(step + 1)} className="gap-1.5 md:gap-2 px-4 md:px-6 text-sm md:text-base">
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button 
                  variant="cta" 
                  onClick={handleDownloadPDF} 
                  disabled={isGenerating}
                  className="gap-1.5 md:gap-2 px-4 md:px-6 text-sm md:text-base"
                >
                  <Download className="w-4 h-4" />
                  {isGenerating ? "Generating..." : "Download PDF"}
                </Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { forwardRef } from "react";

const InvoicePreview = forwardRef<HTMLDivElement, { data: InvoiceData }>(function InvoicePreview({ data }, ref) {
  const theme = data.theme || invoiceThemes[0];
  const subtotal = data.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const tax = (subtotal * data.taxRate) / 100;
  const total = subtotal + tax;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  const typeLabels: Record<InvoiceType, string> = {
    freelancer: "FREELANCER INVOICE",
    agency: "AGENCY INVOICE",
    business: "BUSINESS INVOICE",
    consultant: "CONSULTANT INVOICE",
    creator: "CREATOR INVOICE",
  };

  return (
    <div 
      ref={ref} 
      className="p-4 md:p-8 lg:p-10 mx-auto"
      style={{ 
        backgroundColor: theme.background, 
        minHeight: "700px",
        maxWidth: "800px",
        fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6 md:mb-10">
        <div className="flex items-center gap-3 md:gap-4">
          <div
            className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center text-white font-bold text-lg md:text-xl"
            style={{ backgroundColor: theme.primary }}
          >
            {data.userInfo.name ? data.userInfo.name[0].toUpperCase() : "I"}
          </div>
          <div>
            <h1 
              className="text-lg md:text-2xl font-bold tracking-tight"
              style={{ color: theme.primary }}
            >
              {typeLabels[data.type]}
            </h1>
            <p 
              className="text-xs md:text-sm font-medium mt-0.5"
              style={{ color: theme.secondary }}
            >
              #{data.invoiceDetails.invoiceNumber}
            </p>
          </div>
        </div>
        
        <div className="text-left sm:text-right">
          <p 
            className="font-bold text-base md:text-lg"
            style={{ color: theme.primary }}
          >
            {data.userInfo.name || "Your Business"}
          </p>
          {data.userInfo.email && (
            <p className="text-sm mt-1" style={{ color: theme.secondary }}>{data.userInfo.email}</p>
          )}
          {data.userInfo.phone && (
            <p className="text-sm" style={{ color: theme.secondary }}>{data.userInfo.phone}</p>
          )}
          {(data.userInfo.city || data.userInfo.state) && (
            <p className="text-sm" style={{ color: theme.secondary }}>
              {[data.userInfo.city, data.userInfo.state].filter(Boolean).join(", ")}
            </p>
          )}
          {data.userInfo.gstin && (
            <p className="text-sm" style={{ color: theme.secondary }}>GST: {data.userInfo.gstin}</p>
          )}
        </div>
      </div>

      <div 
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-10 mb-6 md:mb-10 p-4 md:p-6 rounded-xl md:rounded-2xl"
        style={{ backgroundColor: theme.primary + "08" }}
      >
        <div>
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-2 md:mb-3"
            style={{ color: theme.accent }}
          >
            From
          </p>
          <p 
            className="font-bold text-base md:text-lg"
            style={{ color: theme.primary }}
          >
            {data.userInfo.name || "Your Name"}
          </p>
          {data.userInfo.address && (
            <p className="text-sm mt-1" style={{ color: theme.secondary }}>{data.userInfo.address}</p>
          )}
          {(data.userInfo.city || data.userInfo.state) && (
            <p className="text-sm" style={{ color: theme.secondary }}>
              {[data.userInfo.city, data.userInfo.state].filter(Boolean).join(", ")}
            </p>
          )}
          {data.userInfo.email && (
            <p className="text-sm mt-1" style={{ color: theme.secondary }}>{data.userInfo.email}</p>
          )}
        </div>
        
        <div>
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-2 md:mb-3"
            style={{ color: theme.accent }}
          >
            Bill To
          </p>
          <p 
            className="font-bold text-base md:text-lg"
            style={{ color: theme.primary }}
          >
            {data.clientInfo.name || "Client Name"}
          </p>
          {data.clientInfo.company && (
            <p className="text-sm mt-1" style={{ color: theme.secondary }}>{data.clientInfo.company}</p>
          )}
          {data.clientInfo.address && (
            <p className="text-sm mt-1" style={{ color: theme.secondary }}>{data.clientInfo.address}</p>
          )}
          {(data.clientInfo.city || data.clientInfo.state) && (
            <p className="text-sm" style={{ color: theme.secondary }}>
              {[data.clientInfo.city, data.clientInfo.state].filter(Boolean).join(", ")}
            </p>
          )}
          {data.clientInfo.email && (
            <p className="text-sm mt-1" style={{ color: theme.secondary }}>{data.clientInfo.email}</p>
          )}
          {data.clientInfo.gstin && (
            <p className="text-sm" style={{ color: theme.secondary }}>GST: {data.clientInfo.gstin}</p>
          )}
        </div>
      </div>

      <div 
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-10 p-3 md:p-5 rounded-xl md:rounded-2xl"
        style={{ backgroundColor: theme.background, border: `1px solid ${theme.accent}20` }}
      >
        <div>
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-1"
            style={{ color: theme.accent }}
          >
            Invoice Date
          </p>
          <p 
            className="font-semibold"
            style={{ color: theme.primary }}
          >
            {formatDate(data.invoiceDetails.invoiceDate)}
          </p>
        </div>
        <div>
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-1"
            style={{ color: theme.accent }}
          >
            Due Date
          </p>
          <p 
            className="font-semibold"
            style={{ color: theme.primary }}
          >
            {formatDate(data.invoiceDetails.dueDate)}
          </p>
        </div>
        <div>
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-1"
            style={{ color: theme.accent }}
          >
            Total Due
          </p>
          <p 
            className="font-bold text-xl md:text-2xl"
            style={{ color: theme.primary }}
          >
            {formatCurrency(total)}
          </p>
        </div>
      </div>

      <div className="mb-6 md:mb-8 overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr 
              className="border-b-2"
              style={{ borderColor: theme.primary }}
            >
              <th 
                className="text-left py-3 md:py-4 text-xs font-semibold uppercase tracking-wider"
                style={{ color: theme.accent }}
              >
                Description
              </th>
              <th 
                className="text-center py-3 md:py-4 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell"
                style={{ color: theme.accent }}
              >
                HSN
              </th>
              <th 
                className="text-center py-3 md:py-4 text-xs font-semibold uppercase tracking-wider"
                style={{ color: theme.accent }}
              >
                Qty
              </th>
              <th 
                className="text-right py-3 md:py-4 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell"
                style={{ color: theme.accent }}
              >
                Rate
              </th>
              <th 
                className="text-right py-3 md:py-4 text-xs font-semibold uppercase tracking-wider"
                style={{ color: theme.accent }}
              >
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, i) => (
              <tr 
                key={i} 
                className="border-b"
                style={{ borderColor: theme.accent + "15" }}
              >
                <td className="py-3 md:py-4" style={{ color: theme.textColor }}>{item.description || "—"}</td>
                <td className="py-3 md:py-4 text-center hidden sm:table-cell" style={{ color: theme.secondary }}>{item.hsnCode || "—"}</td>
                <td className="py-3 md:py-4 text-center" style={{ color: theme.secondary }}>{item.quantity}</td>
                <td className="py-3 md:py-4 text-right hidden sm:table-cell" style={{ color: theme.secondary }}>{formatCurrency(item.rate)}</td>
                <td 
                  className="py-3 md:py-4 text-right font-semibold"
                  style={{ color: theme.primary }}
                >
                  {formatCurrency(item.quantity * item.rate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mb-6 md:mb-10">
        <div className="w-48 md:w-72">
          <div 
            className="flex justify-between py-3"
            style={{ color: theme.secondary }}
          >
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {data.taxRate > 0 && (
            <div 
              className="flex justify-between py-3"
              style={{ color: theme.secondary }}
            >
              <span>Tax ({data.taxRate}%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
          )}
          <div 
            className="flex justify-between py-4 border-t-2 font-bold text-xl"
            style={{ borderColor: theme.primary, color: theme.primary }}
          >
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      {data.notes && (
        <div 
          className="mb-8 p-5 rounded-2xl"
          style={{ backgroundColor: theme.primary + "08" }}
        >
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: theme.accent }}
          >
            Notes
          </p>
          <p 
            className="text-sm leading-relaxed"
            style={{ color: theme.secondary }}
          >
            {data.notes}
          </p>
        </div>
      )}

      {(data.userInfo.bankName || data.userInfo.accountNumber) && (
        <div 
          className="p-5 rounded-2xl mb-8"
          style={{ backgroundColor: theme.background, border: `1px solid ${theme.accent}20` }}
        >
          <p 
            className="text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ color: theme.accent }}
          >
            Payment Details
          </p>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-xs" style={{ color: theme.accent }}>Bank</p>
              <p className="font-medium" style={{ color: theme.primary }}>{data.userInfo.bankName || "—"}</p>
            </div>
            <div>
              <p className="text-xs" style={{ color: theme.accent }}>Account</p>
              <p className="font-medium" style={{ color: theme.primary }}>{data.userInfo.accountNumber || "—"}</p>
            </div>
            <div>
              <p className="text-xs" style={{ color: theme.accent }}>IFSC</p>
              <p className="font-medium" style={{ color: theme.primary }}>{data.userInfo.ifscCode || "—"}</p>
            </div>
          </div>
        </div>
      )}

      <div className="pt-8 border-t text-center">
        <p 
          className="text-sm font-medium"
          style={{ color: theme.accent }}
        >
          Thank you for your business!
        </p>
        <p 
          className="text-xs mt-2"
          style={{ color: theme.accent + "80" }}
        >
          Powered by InvoiceGen
        </p>
      </div>
    </div>
  );
});