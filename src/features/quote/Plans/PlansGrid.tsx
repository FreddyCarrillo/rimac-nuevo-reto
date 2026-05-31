import { useRef, useState, type UIEvent } from 'react';
import type { ApiPlan, QuoteTarget } from '@/types/quote';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons/Icon';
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
    <>
      {/* Mobile: carousel con prev/next y contador N/M */}
      <div className="lg:hidden">
        <PlansCarousel
          plans={plans}
          target={target}
          recommendedName={recommendedName}
          onSelect={onSelect}
        />
      </div>

      {/* Desktop: grid de 3 tarjetas */}
      <ul className="hidden flex-wrap justify-center gap-8 lg:flex">
        {plans.map((plan) => (
          <li key={plan.name} className="flex">
            <PlanCard
              plan={plan}
              target={target}
              recommended={plan.name === recommendedName}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

interface PlansCarouselProps {
  plans: ApiPlan[];
  target: QuoteTarget;
  recommendedName: string | null;
  onSelect: (plan: ApiPlan) => void;
}

/**
 * Carousel mobile: tarjeta centrada con peek de la siguiente, navegable por
 * swipe nativo (scroll-snap) o por los botones prev/next del pie.
 *
 * El estado `index` es derivado del scroll: el handler busca la tarjeta cuyo
 * centro está más cerca del centro del viewport. Esto mantiene la sincronía
 * entre swipe manual y botones sin necesidad de IntersectionObserver.
 */
function PlansCarousel({ plans, target, recommendedName, onSelect }: PlansCarouselProps) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.children[i] as HTMLElement | undefined;
    if (!card) return;
    // Centramos la tarjeta destino dentro del viewport del scroller.
    const offset = card.offsetLeft - (scroller.clientWidth - card.clientWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' });
    setIndex(i);
  };

  const handleScroll = (_e: UIEvent<HTMLUListElement>) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const scrollCenter = scroller.scrollLeft + scroller.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;
    Array.from(scroller.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const center = el.offsetLeft + el.clientWidth / 2;
      const diff = Math.abs(center - scrollCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    });
    if (closest !== index) setIndex(closest);
  };

  const canPrev = index > 0;
  const canNext = index < plans.length - 1;

  return (
    <div className="flex flex-col gap-6">
      <ul
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto"
      >
        {plans.map((plan) => (
          <li key={plan.name} className="flex shrink-0 snap-center">
            <PlanCard
              plan={plan}
              target={target}
              recommended={plan.name === recommendedName}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
      <nav
        aria-label="Navegación de planes"
        className="flex items-center justify-center gap-4"
      >
        <CarouselButton
          onClick={() => goTo(index - 1)}
          disabled={!canPrev}
          ariaLabel="Plan anterior"
        >
          <ChevronLeftIcon width={14} height={14} strokeWidth={3} />
        </CarouselButton>
        <span
          aria-live="polite"
          className="font-display text-[14px] leading-5 font-bold text-n700"
        >
          {index + 1} / {plans.length}
        </span>
        <CarouselButton
          onClick={() => goTo(index + 1)}
          disabled={!canNext}
          ariaLabel="Plan siguiente"
        >
          <ChevronRightIcon width={14} height={14} strokeWidth={3} />
        </CarouselButton>
      </nav>
    </div>
  );
}

function CarouselButton({
  children,
  onClick,
  disabled,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled: boolean;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rimac-blue text-rimac-blue transition-colors hover:bg-rimac-blue/10 disabled:cursor-not-allowed disabled:border-n500 disabled:text-n500 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}
