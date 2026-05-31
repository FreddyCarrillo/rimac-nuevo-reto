import { use } from 'react';
import { QuoteContext, type QuoteContextValue } from '@/context/quoteContextValue';

/**
 * Consumidor del contexto del cotizador.
 * Usa el hook `use` de React 19 (equivalente funcional a useContext).
 */
export function useQuote(): QuoteContextValue {
  const ctx = use(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote() debe usarse dentro de <QuoteProvider>.');
  }
  return ctx;
}
