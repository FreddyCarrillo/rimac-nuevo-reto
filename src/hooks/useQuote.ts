import { use } from 'react';
import { QuoteContext, type QuoteContextValue } from '@/context/quoteContextValue';

export function useQuote(): QuoteContextValue {
  const ctx = use(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote() debe usarse dentro de <QuoteProvider>.');
  }
  return ctx;
}
