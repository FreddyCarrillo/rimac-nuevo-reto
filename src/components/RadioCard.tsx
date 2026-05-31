import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface RadioCardProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  title: string;
  description: string;
  icon: ReactNode;
}

/**
 * Tarjeta seleccionable estilo "Para mí" / "Para alguien más".
 * Cuando está seleccionada: borde oscuro 3px y check verde en la esquina sup. der.
 * Cuando no: sombra suave y radio "vacío".
 */
export function RadioCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  icon,
}: RadioCardProps) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer flex-col rounded-card bg-white px-6 pt-4 pb-10 text-left',
        'transition-shadow',
        checked
          ? 'border-[3px] border-ink shadow-none'
          : 'border-[3px] border-transparent shadow-card-sm hover:shadow-card',
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'absolute top-4 right-6 inline-flex h-6 w-6 items-center justify-center rounded-full',
          checked
            ? 'bg-success text-white'
            : 'border-2 border-n500 bg-white text-transparent',
        )}
      >
        {checked && (
          <svg viewBox="0 0 24 24" width={14} height={14} aria-hidden>
            <path
              d="m5 12 5 5L20 7"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <div className="flex flex-col items-start gap-2">
        <span className="text-rimac-red">{icon}</span>
        <span className="font-display text-n700 text-[20px] leading-7 font-black tracking-[-0.2px]">
          {title}
        </span>
        <span className="font-display text-n700 text-[12px] leading-5 tracking-[0.2px]">
          {description}
        </span>
      </div>
    </label>
  );
}
