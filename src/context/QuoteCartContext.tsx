'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { QuoteCartItem } from '@/types/domain';

interface QuoteCartContextValue {
  items: QuoteCartItem[];
  totalQuantity: number;
  addItem: (item: QuoteCartItem) => void;
  updateQuantity: (productId: string, configuration: string, quantity: number) => void;
  removeItem: (productId: string, configuration: string) => void;
  clearCart: () => void;
}

const QuoteCartContext = createContext<QuoteCartContextValue | undefined>(undefined);
const STORAGE_KEY = 'ehs_lynx_quote_cart_v1';

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteCartItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setItems(JSON.parse(saved) as QuoteCartItem[]);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (item: QuoteCartItem) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === item.productId && i.configuration === item.configuration,
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + item.quantity,
          comment: item.comment || updated[idx].comment,
        };
        return updated;
      }
      return [...prev, item];
    });
  };

  const updateQuantity = (productId: string, configuration: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, configuration);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.configuration === configuration ? { ...i, quantity } : i,
      ),
    );
  };

  const removeItem = (productId: string, configuration: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.configuration === configuration)),
    );
  };

  const clearCart = () => setItems([]);

  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <QuoteCartContext.Provider
      value={{ items, totalQuantity, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) {
    throw new Error('useQuoteCart must be used within QuoteCartProvider');
  }
  return ctx;
}
