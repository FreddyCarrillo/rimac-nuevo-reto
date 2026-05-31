import { createContext } from 'react';
import type { ApiPlan, ApiUser, Quote, QuoteForm, QuoteTarget } from '@/types/quote';

export interface QuoteActions {
  setForm: (form: QuoteForm) => void;
  setUser: (user: ApiUser) => void;
  setTarget: (target: QuoteTarget) => void;
  clearTarget: () => void;
  selectPlan: (plan: ApiPlan) => void;
  reset: () => void;
}

export interface QuoteContextValue {
  state: Quote;
  actions: QuoteActions;
}

export const QuoteContext = createContext<QuoteContextValue | null>(null);
