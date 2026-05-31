import { useId, type InputHTMLAttributes, type Ref } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  error,
  hint,
  id,
  className,
  required,
  ref,
  ...props
}: InputProps) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="font-sans text-[14px] leading-4 font-semibold tracking-[0.2px] text-ink"
        >
          {label}
          {required && <span className="ml-0.5 text-rimac-red">*</span>}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={cn(
          'w-full rounded-md border bg-white px-3 py-[10px] font-sans text-[16px] leading-7 text-ink',
          'placeholder:text-n500 outline-none transition-colors',
          'focus:border-rimac-blue focus:ring-2 focus:ring-rimac-blue/20',
          error ? 'border-rimac-red' : 'border-border-strong',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-[12px] leading-4 text-rimac-red">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-n600 text-[12px] leading-4">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
