import { cn } from '@/utils/cn';

export interface Step {
  id: string;
  label: string;
}

interface StepperProps {
  steps: ReadonlyArray<Step>;
  /** Índice (0-based) del paso actual. */
  current: number;
}

/**
 * Stepper horizontal (paso N + label, separados por línea punteada).
 * En desktop muestra label; en mobile (xs) oculta el label para ahorrar espacio.
 */
export function Stepper({ steps, current }: StepperProps) {
  return (
    <nav aria-label="Progreso de cotización" className="w-full bg-n200">
      <ol className="mx-auto flex max-w-[1360px] items-center justify-center gap-4 px-4 py-4">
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
                    'hidden font-display text-[16px] leading-6 tracking-[0.2px] sm:inline',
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
