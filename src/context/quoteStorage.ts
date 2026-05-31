import type { ApiPlan, ApiUser, Quote, QuoteForm, SelectedPlan } from '@/types/quote';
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
    const parsed: unknown = JSON.parse(raw);
    // localStorage es input no confiable: el usuario puede editarlo a mano,
    // o un v0 del schema puede colarse. Validamos antes de aceptar.
    if (!isQuote(parsed)) return INITIAL_QUOTE;
    return parsed;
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

// — Guards de schema —

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isQuoteForm(value: unknown): value is QuoteForm {
  if (!isObject(value)) return false;
  return (
    (value.documentType === 'DNI' || value.documentType === 'CE') &&
    typeof value.documentNumber === 'string' &&
    typeof value.phone === 'string' &&
    typeof value.acceptedPrivacy === 'boolean' &&
    typeof value.acceptedCommercial === 'boolean'
  );
}

function isApiUser(value: unknown): value is ApiUser {
  if (!isObject(value)) return false;
  return (
    typeof value.name === 'string' &&
    typeof value.lastName === 'string' &&
    typeof value.birthDay === 'string'
  );
}

function isApiPlan(value: unknown): value is ApiPlan {
  if (!isObject(value)) return false;
  return (
    typeof value.name === 'string' &&
    isFiniteNumber(value.price) &&
    Array.isArray(value.description) &&
    value.description.every((d) => typeof d === 'string') &&
    isFiniteNumber(value.age)
  );
}

function isSelectedPlan(value: unknown): value is SelectedPlan {
  if (!isObject(value)) return false;
  return (
    isApiPlan(value.plan) &&
    isFiniteNumber(value.finalPrice) &&
    typeof value.hasDiscount === 'boolean'
  );
}

export function isQuote(value: unknown): value is Quote {
  if (!isObject(value)) return false;
  return (
    (value.form === null || isQuoteForm(value.form)) &&
    (value.user === null || isApiUser(value.user)) &&
    (value.target === null || value.target === 'self' || value.target === 'other') &&
    (value.selectedPlan === null || isSelectedPlan(value.selectedPlan))
  );
}
