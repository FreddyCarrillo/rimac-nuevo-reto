import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { ChevronLeftIcon } from '@/components/icons/Icon';

interface BackButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function BackButton({ label = 'Volver', className, type = 'button', ...props }: BackButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center gap-2 font-display text-[18px] leading-5 font-bold tracking-[0.4px] text-rimac-blue',
        'rounded-md outline-none hover:underline focus-visible:ring-2 focus-visible:ring-rimac-blue/30',
        className,
      )}
      {...props}
    >
      <span className="border-rimac-blue inline-flex h-5 w-5 items-center justify-center rounded-full border-2">
        <ChevronLeftIcon width={12} height={12} strokeWidth={3} />
      </span>
      {label}
    </button>
  );
}
