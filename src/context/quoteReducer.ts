import type { ApiPlan, ApiUser, Quote, QuoteForm, QuoteTarget, SelectedPlan } from '@/types/quote';
import { applyDiscount } from '@/utils/discount';

export const INITIAL_QUOTE: Quote = {
  form: null,
  user: null,
  target: null,
  selectedPlan: null,
};

export type QuoteAction =
  | { type: 'SET_FORM'; form: QuoteForm }
  | { type: 'SET_USER'; user: ApiUser }
  | { type: 'SET_TARGET'; target: QuoteTarget }
  | { type: 'CLEAR_TARGET' }
  | { type: 'SELECT_PLAN'; plan: ApiPlan }
  | { type: 'RESET' };

/**
 * Reducer puro del cotizador.
 *
 * Invariantes:
 * - selectedPlan SIEMPRE refleja el target actual: si cambia target, recalculamos finalPrice.
 * - SELECT_PLAN requiere que ya exista target (si no, es no-op defensivo).
 */
export function quoteReducer(state: Quote, action: QuoteAction): Quote {
  switch (action.type) {
    case 'SET_FORM':
      return { ...state, form: action.form };

    case 'SET_USER':
      return { ...state, user: action.user };

    case 'SET_TARGET': {
      if (state.target === action.target) return state;
      const selectedPlan = state.selectedPlan
        ? buildSelectedPlan(state.selectedPlan.plan, action.target)
        : null;
      return { ...state, target: action.target, selectedPlan };
    }

    case 'CLEAR_TARGET': {
      if (state.target === null && state.selectedPlan === null) return state;
      return { ...state, target: null, selectedPlan: null };
    }

    case 'SELECT_PLAN': {
      if (!state.target) return state;
      return { ...state, selectedPlan: buildSelectedPlan(action.plan, state.target) };
    }

    case 'RESET':
      return INITIAL_QUOTE;
  }
}

export function buildSelectedPlan(plan: ApiPlan, target: QuoteTarget): SelectedPlan {
  const { finalPrice, hasDiscount } = applyDiscount(plan.price, target);
  return { plan, finalPrice, hasDiscount };
}
