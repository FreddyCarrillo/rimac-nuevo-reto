import type { Quote } from '@/types/quote';
import { INITIAL_QUOTE } from './quoteReducer';

/**
 * Versionamos la clave para poder romper compatibilidad sin afectar usuarios:
 * basta con cambiar el sufijo y los estados viejos se ignoran.
 */
export const STORAGE_KEY = 'rimac:quote:v1';

export function loadQuote(): Quote {
  if (typeof window === 'undefined') return INITIAL_QUOTE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_QUOTE;
    const parsed = JSON.parse(raw) as Quote;
    return { ...INITIAL_QUOTE, ...parsed };
  } catch {
    return INITIAL_QUOTE;
  }
}

export function saveQuote(state: Quote): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota / disabled / privacy mode: degradamos silenciosamente.
  }
}

export function clearQuote(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
