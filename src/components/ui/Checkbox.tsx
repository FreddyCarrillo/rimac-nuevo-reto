import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cn } from '@/utils/cn';
import { CheckIcon } from '@/components/icons/Icon';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> {
  label: ReactNode;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Checkbox({ label, error, id, className, checked, ref, ...props }: CheckboxProps) {
  const reactId = useId();
  const inputId = id ?? reactId;

  return (
    <div className="flex w-full flex-col gap-1">
      <label
        htmlFor={inputId}
        className={cn(
          'grid w-full cursor-pointer grid-cols-[20px_1fr] items-start gap-3',
          className,
        )}
      >
        <span className="relative inline-flex h-5 w-5 items-center justify-center">
          <input
            id={inputId}
            ref={ref}
            type="checkbox"
            checked={checked}
            className="peer absolute inset-0 h-5 w-5 cursor-pointer opacity-0"
            {...props}
          />
          <span
            aria-hidden
            className={cn(
              'pointer-events-none flex h-5 w-5 items-center justify-center rounded-[4px] border-2 transition-colors',
              'border-ink peer-focus-visible:ring-2 peer-focus-visible:ring-rimac-blue/40',
              checked ? 'bg-ink text-white' : 'bg-white text-transparent',
              error && !checked && 'border-rimac-red',
            )}
          >
            <CheckIcon width={14} height={14} />
          </span>
        </span>
        <span className="min-w-0 font-sans text-[12px] leading-5 tracking-[0.1px] break-words text-ink-soft">
          {label}
        </span>
      </label>
      {error && <p className="ml-8 text-[12px] leading-4 text-rimac-red">{error}</p>}
    </div>
  );
}
