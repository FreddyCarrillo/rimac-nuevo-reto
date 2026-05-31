import { useMemo } from 'react';
import { fetchPlans } from '@/services/quoteApi';
import { useAsync } from './useAsync';
import type { ApiPlan } from '@/types/quote';

interface UsePlansResult {
  plans: ApiPlan[] | null;
  loading: boolean;
  error: Error | null;
}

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
