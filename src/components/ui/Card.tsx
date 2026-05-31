import type { HTMLAttributes, Ref } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  shadow?: 'sm' | 'md' | 'none';
  ref?: Ref<HTMLDivElement>;
}

const shadowMap = {
  sm: 'shadow-card-sm',
  md: 'shadow-card',
  none: '',
} as const;

export function Card({ shadow = 'md', className, ref, ...props }: CardProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-card border border-transparent bg-white',
        shadowMap[shadow],
        className,
      )}
      {...props}
    />
  );
}
