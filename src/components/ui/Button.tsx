import type { ButtonHTMLAttributes, Ref } from 'react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'red' | 'dark' | 'ghost';
export type ButtonSize = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

const variantClasses: Record<ButtonVariant, string> = {
  red: 'bg-rimac-red text-white hover:bg-rimac-red-hover focus-visible:ring-rimac-red/30',
  dark: 'bg-ink text-white hover:bg-ink-soft focus-visible:ring-ink/30',
  ghost: 'bg-transparent text-rimac-blue hover:bg-rimac-blue/10 focus-visible:ring-rimac-blue/30',
};

const sizeClasses: Record<ButtonSize, string> = {
  // md → rounded-[32px] (botones de card "Seleccionar Plan")
  md: 'px-8 py-[14px] text-[18px] leading-5 rounded-[32px]',
  // lg → rounded-[40px] (CTA "Cotiza aquí" del Home)
  lg: 'px-10 py-5 text-[20px] leading-6 rounded-[40px]',
};

export function Button({
  variant = 'red',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-display font-bold tracking-[0.4px]',
        'transition-colors outline-none focus-visible:ring-4',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  );
}
