import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { BackButton } from '@/components/BackButton';
import { useQuote } from '@/hooks/useQuote';
import { usePlans } from '@/hooks/usePlans';
import { calculateAge } from '@/utils/date';
import type { ApiPlan, QuoteTarget } from '@/types/quote';
import { TargetSelector } from './TargetSelector';
import { PlansGrid } from './PlansGrid';

export function PlansPage() {
  const navigate = useNavigate();
  const { state, actions } = useQuote();

  // Cada vez que entras a /planes, limpiamos target y selectedPlan.
  // Esto evita que una selección previa (persistida en localStorage) quede
  // pre-seleccionada al volver a la vista, ya sea por refresh, navegación
  // directa por URL o BackButton desde /resumen.
  useEffect(() => {
    actions.clearTarget();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const userAge = useMemo(() => {
    if (!state.user) return null;
    try {
      return calculateAge(state.user.birthDay);
    } catch {
      return null;
    }
  }, [state.user]);

  const { plans, loading, error } = usePlans(userAge);

  if (!state.user) return null; // guard externo redirige; defensa

  const handleTargetChange = (target: QuoteTarget) => {
    actions.setTarget(target);
  };

  const handleSelectPlan = (plan: ApiPlan) => {
    actions.selectPlan(plan);
    navigate('/resumen');
  };

  return (
    <section className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 py-10 sm:px-12 lg:px-12 lg:py-16 2xl:px-[216px]">
      <BackButton onClick={() => navigate('/')} />

      <TargetSelector
        firstName={state.user.name}
        value={state.target}
        onChange={handleTargetChange}
      />

      {state.target && (
        <div className="flex flex-col gap-6">
          {loading && <PlansSkeleton />}
          {error && (
            <p
              role="alert"
              className="rounded-card border border-rimac-red/30 bg-white p-6 text-center text-rimac-red"
            >
              No pudimos cargar los planes. Intenta nuevamente.
            </p>
          )}
          {plans && !loading && !error && (
            <PlansGrid plans={plans} target={state.target} onSelect={handleSelectPlan} />
          )}
        </div>
      )}
    </section>
  );
}

function PlansSkeleton() {
  return (
    <ul className="flex flex-wrap justify-center gap-8" aria-label="Cargando planes">
      {Array.from({ length: 3 }).map((_, i) => (
        <li
          key={i}
          className="h-[600px] w-[288px] animate-pulse rounded-card bg-white shadow-card-sm"
        />
      ))}
    </ul>
  );
}
