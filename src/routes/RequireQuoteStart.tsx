import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useQuote } from '@/hooks/useQuote';

export function RequireQuoteStart({
  children,
  requirePlan = false,
}: {
  children: ReactNode;
  requirePlan?: boolean;
}) {
  const { state } = useQuote();

  if (!state.form || !state.user) {
    return <Navigate to="/" replace />;
  }
  if (requirePlan && !state.selectedPlan) {
    return <Navigate to="/planes" replace />;
  }

  return <>{children}</>;
}
