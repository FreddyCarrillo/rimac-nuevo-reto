import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { applyDiscount, OTHER_DISCOUNT_PERCENT } from '@/utils/discount';
import type { ApiPlan, QuoteTarget } from '@/types/quote';
import { getPlanIcon } from './planIcons';
import { formatPlanDescription, getDescriptionIcon } from './planDescriptionFormat';

interface PlanCardProps {
  plan: ApiPlan;
  target: QuoteTarget;
  recommended?: boolean;
  onSelect: (plan: ApiPlan) => void;
}

/**
 * Tarjeta de un plan dentro del listado:
 * - Si target = 'other' aplica 5% de descuento (precio original tachado + precio final).
 * - Si target = 'self' muestra solo el precio original.
 * - Etiqueta "Plan recomendado" verde opcional.
 */
export function PlanCard({ plan, target, recommended = false, onSelect }: PlanCardProps) {
  const { finalPrice, hasDiscount } = applyDiscount(plan.price, target);

  return (
    <Card
      shadow="md"
      className={cn(
        // Altura fija como en el Figma para que las 3 tarjetas queden alineadas
        // sin importar la longitud de los bullets.
        'flex h-[687px] w-[288px] shrink-0 flex-col gap-6 px-8 pb-12',
        recommended ? 'pt-10' : 'pt-[68px]',
      )}
    >
      <header className="flex flex-col gap-2">
        {recommended && (
          <span className="bg-promo inline-flex w-fit items-center rounded-md px-2 py-[2px] font-display text-[12px] leading-4 font-black tracking-[0.4px] text-n700">
            Plan recomendado
          </span>
        )}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-1 flex-col gap-6">
            <h3 className="font-display text-n700 text-[24px] leading-8 font-black tracking-[-0.2px]">
              {plan.name.trim()}
            </h3>
            <div className="flex flex-col gap-1">
              <span className="font-display text-n600 text-[12px] leading-4 font-black tracking-[0.6px] uppercase">
                Costo del plan
              </span>
              {hasDiscount && (
                <span
                  className="font-display text-n600 text-[14px] leading-5 line-through"
                  aria-label={`Precio original ${plan.price} dólares al mes`}
                >
                  ${plan.price} antes
                </span>
              )}
              <span className="font-display text-n700 text-[20px] leading-7 font-black tracking-[-0.2px]">
                ${formatPrice(finalPrice)} al mes
              </span>
            </div>
          </div>
          <span aria-hidden className="shrink-0">
            {getPlanIcon(plan.name)}
          </span>
        </div>
      </header>

      <hr className="border-0 border-t border-n400" />

      <ul className="flex flex-1 flex-col gap-6 font-display text-[16px] leading-7 text-n700">
        {plan.description.map((line, idx) => (
          <li key={idx} className="flex items-start gap-3 lg:gap-2">
            {/* Mobile: icono ilustrativo */}
            <span aria-hidden className="mt-1 shrink-0 text-n700 lg:hidden">
              {getDescriptionIcon(line)}
            </span>
            {/* Desktop: punto pequeño (mantiene look de list-disc original) */}
            <span
              aria-hidden
              className="mt-[10px] hidden h-1.5 w-1.5 shrink-0 rounded-full bg-n700 lg:block"
            />
            <span className="flex-1">{formatPlanDescription(line)}</span>
          </li>
        ))}
      </ul>

      <Button variant="red" fullWidth onClick={() => onSelect(plan)}>
        Seleccionar Plan
      </Button>

      {hasDiscount && (
        <p className="sr-only">
          Aplica {OTHER_DISCOUNT_PERCENT}% de descuento por cotización para otra persona.
        </p>
      )}
    </Card>
  );
}

function formatPrice(price: number): string {
  // 37.05 → "37.05", 39 → "39", 94.5 → "94.5"
  return Number.isInteger(price) ? String(price) : price.toFixed(2).replace(/\.?0+$/, '');
}
