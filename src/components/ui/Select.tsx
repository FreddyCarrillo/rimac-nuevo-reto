import { useId, type SelectHTMLAttributes, type Ref } from 'react';
import { cn } from '@/utils/cn';
import { ChevronDownIcon } from '@/components/icons/Icon';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  options: ReadonlyArray<SelectOption>;
  error?: string;
  ref?: Ref<HTMLSelectElement>;
}

export function Select({
  label,
  options,
  error,
  id,
  className,
  required,
  ref,
  ...props
}: SelectProps) {
  const reactId = useId();
  const selectId = id ?? reactId;

  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <label
          htmlFor={selectId}
          className="font-sans text-[14px] leading-4 font-semibold tracking-[0.2px] text-ink"
        >
          {label}
          {required && <span className="ml-0.5 text-rimac-red">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          ref={ref}
          aria-invalid={error ? 'true' : undefined}
          className={cn(
            'w-full appearance-none rounded-md border bg-white px-3 py-[10px] pr-9',
            'font-sans text-[16px] leading-7 text-ink outline-none transition-colors',
            'focus:border-rimac-blue focus:ring-2 focus:ring-rimac-blue/20',
            error ? 'border-rimac-red' : 'border-border-strong',
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          className="text-ink pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
          width={20}
          height={20}
        />
      </div>
      {error && <p className="text-[12px] leading-4 text-rimac-red">{error}</p>}
    </div>
  );
}
