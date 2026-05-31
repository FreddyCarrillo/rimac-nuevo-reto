import { cn } from '@/utils/cn';
import { ChevronLeftIcon } from '@/components/icons/Icon';

export interface Step {
  id: string;
  label: string;
}

interface StepperProps {
  steps: ReadonlyArray<Step>;
  /** Índice (0-based) del paso actual. */
  current: number;
  /** Callback opcional para la flecha de retroceso del variant mobile. */
  onBack?: () => void;
  /** Si es false oculta el variant mobile (útil para vistas que no llevan barra mobile). */
  showOnMobile?: boolean;
}

/**
 * Stepper responsivo:
 * - Mobile: flecha de retroceso + "Paso N de M" + barra de progreso lineal (bg transparente).
 * - Desktop (lg+): círculos numerados con label, separados por conector punteado
 *   sobre fondo #edeffc (bg-n200) como en el Figma.
 *
 * El callback `onBack` solo se renderiza en el variant mobile (el desktop
 * deja que la página renderice su propio BackButton).
 */
export function Stepper({ steps, current, onBack, showOnMobile = true }: StepperProps) {
  const total = steps.length;
  const progress = Math.min(100, Math.max(0, ((current + 1) / total) * 100));

  return (
    <nav aria-label="Progreso de cotización" className="w-full lg:bg-n200">
      {/* Mobile: barra + "Paso N de M" + flecha */}
      {showOnMobile && (
      <div className="flex items-center gap-3 px-6 py-3 lg:hidden">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver al paso anterior"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-n500 text-n600 transition-colors hover:border-rimac-blue hover:text-rimac-blue"
          >
            <ChevronLeftIcon width={12} height={12} strokeWidth={3} />
          </button>
        )}
        <span className="font-display text-[10px] leading-4 font-black tracking-[0.8px] whitespace-nowrap text-n700 uppercase">
          Paso {current + 1} de {total}
        </span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-n400">
          <div
            className="h-full rounded-full bg-rimac-blue transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      )}

      {/* Desktop: círculos + label */}
      <ol className="mx-auto hidden max-w-[1360px] items-center justify-center gap-4 px-4 py-4 lg:flex">
        {steps.map((step, idx) => {
          const isActive = idx === current;
          const isLast = idx === steps.length - 1;
          return (
            <li key={step.id} className="flex items-center gap-4">
              <div className="flex items-center gap-4">
                <span
                  aria-current={isActive ? 'step' : undefined}
                  className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-full font-display text-[12px] leading-4 font-bold',
                    isActive
                      ? 'bg-rimac-blue text-white'
                      : 'border border-n500 bg-transparent text-n600',
                  )}
                >
                  {idx + 1}
                </span>
                <span
                  className={cn(
                    'font-display text-[16px] leading-6 tracking-[0.2px]',
                    isActive ? 'text-n700 font-bold' : 'text-n600 font-normal',
                  )}
                >
                  {step.label}
                </span>
              </div>
              {!isLast && <DottedConnector />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function DottedConnector() {
  return (
    <span aria-hidden className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="bg-n500 inline-block h-[2px] w-[4px] rounded-full" />
      ))}
    </span>
  );
}
