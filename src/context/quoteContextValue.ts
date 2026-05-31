import { createContext } from 'react';
import type { ApiPlan, ApiUser, Quote, QuoteForm, QuoteTarget } from '@/types/quote';

export interface QuoteActions {
  setForm: (form: QuoteForm) => void;
  setUser: (user: ApiUser) => void;
  setTarget: (target: QuoteTarget) => void;
  /** Limpia target y plan seleccionado (vuelve al estado pre-paso 1). */
  clearTarget: () => void;
  selectPlan: (plan: ApiPlan) => void;
  reset: () => void;
}

export interface QuoteContextValue {
  state: Quote;
  actions: QuoteActions;
}

export const QuoteContext = createContext<QuoteContextValue | null>(null);
