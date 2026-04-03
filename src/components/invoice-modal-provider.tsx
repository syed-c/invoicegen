"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { InvoiceForm } from "./invoice-form";

interface InvoiceModalContextType {
  isOpen: boolean;
  openInvoice: () => void;
  closeInvoice: () => void;
}

const InvoiceModalContext = createContext<InvoiceModalContextType | undefined>(undefined);

export function useInvoiceModal() {
  const context = useContext(InvoiceModalContext);
  if (!context) {
    throw new Error("useInvoiceModal must be used within InvoiceModalProvider");
  }
  return context;
}

interface InvoiceModalProviderProps {
  children: ReactNode;
}

export function InvoiceModalProvider({ children }: InvoiceModalProviderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const openInvoice = () => setIsOpen(true);
  const closeInvoice = () => setIsOpen(false);

  return (
    <InvoiceModalContext.Provider value={{ isOpen, openInvoice, closeInvoice }}>
      {children}
      <InvoiceForm isOpen={isOpen} onClose={closeInvoice} />
    </InvoiceModalContext.Provider>
  );
}