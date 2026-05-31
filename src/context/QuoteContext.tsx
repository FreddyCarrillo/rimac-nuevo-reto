import { useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { INITIAL_QUOTE, quoteReducer } from './quoteReducer';
import { clearQuote, loadQuote, saveQuote } from './quoteStorage';
import { QuoteContext, type QuoteContextValue } from './quoteContextValue';

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quoteReducer, undefined, loadQuote);

  useEffect(() => {
    saveQuote(state);
  }, [state]);

  const value = useMemo<QuoteContextValue>(
    () => ({
      state,
      actions: {
        setForm: (form) => dispatch({ type: 'SET_FORM', form }),
        setUser: (user) => dispatch({ type: 'SET_USER', user }),
        setTarget: (target) => dispatch({ type: 'SET_TARGET', target }),
        clearTarget: () => dispatch({ type: 'CLEAR_TARGET' }),
        selectPlan: (plan) => dispatch({ type: 'SELECT_PLAN', plan }),
        reset: () => {
          clearQuote();
          dispatch({ type: 'RESET' });
        },
      },
    }),
    [state],
  );

  return <QuoteContext value={value}>{children}</QuoteContext>;
}

export { INITIAL_QUOTE };
