import { useMemo } from 'react';
import { fetchPlans } from '@/services/quoteApi';
import { useAsync } from './useAsync';
import type { ApiPlan } from '@/types/quote';

interface UsePlansResult {
  plans: ApiPlan[] | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Carga el catálogo de planes y los filtra por la edad del usuario.
 *
 * Regla del reto: `plan.age` es la edad MÁXIMA permitida para contratar el plan.
 * Mostramos solo los planes para los que el usuario aún califica:
 *   userAge <= plan.age
 */
export function usePlans(userAge: number | null): UsePlansResult {
  const { data, loading, error } = useAsync(
    (signal) => fetchPlans(signal),
    [],
  );

  const plans = useMemo<ApiPlan[] | null>(() => {
    if (!data || userAge == null) return data ? data.list : null;
    return data.list.filter((plan) => userAge <= plan.age);
  }, [data, userAge]);

  return { plans, loading, error };
}
