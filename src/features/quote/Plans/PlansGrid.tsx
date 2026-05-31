import type { ApiPlan, QuoteTarget } from '@/types/quote';
import { PlanCard } from './PlanCard';
import { pickRecommendedPlanName } from './planIcons';

interface PlansGridProps {
  plans: ApiPlan[];
  target: QuoteTarget;
  onSelect: (plan: ApiPlan) => void;
}

export function PlansGrid({ plans, target, onSelect }: PlansGridProps) {
  if (plans.length === 0) {
    return (
      <p className="rounded-card border border-n300 bg-white p-8 text-center text-n600">
        No hay planes disponibles para tu edad actual.
      </p>
    );
  }

  const recommendedName = pickRecommendedPlanName(plans);

  return (
    <div className="overflow-x-auto pb-2 lg:overflow-visible">
      <ul className="flex snap-x snap-mandatory items-stretch gap-8 lg:snap-none lg:flex-wrap lg:justify-center">
        {plans.map((plan) => (
          <li key={plan.name} className="flex snap-center">
            <PlanCard
              plan={plan}
              target={target}
              recommended={plan.name === recommendedName}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
