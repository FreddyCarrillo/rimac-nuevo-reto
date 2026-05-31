import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useQuote } from '@/hooks/useQuote';

/**
 * Bloquea el acceso directo a /planes o /resumen si el usuario nunca cotizó.
 * Sin form ni user en el contexto, no hay nada que mostrar — redirige al Home.
 *
 * En /resumen además se requiere un plan seleccionado; ese chequeo lo hace
 * `requirePlan` opcional.
 */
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
