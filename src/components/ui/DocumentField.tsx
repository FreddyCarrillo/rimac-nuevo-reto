import { useId, type Ref } from 'react';
import { cn } from '@/utils/cn';
import { ChevronDownIcon } from '@/components/icons/Icon';
import type { DocumentType } from '@/types/quote';

const DOC_OPTIONS: ReadonlyArray<{ value: DocumentType; label: string }> = [
  { value: 'DNI', label: 'DNI' },
  { value: 'CE', label: 'CE' },
];

interface DocumentFieldProps {
  label?: string;
  type: DocumentType;
  number: string;
  onTypeChange: (value: DocumentType) => void;
  onNumberChange: (value: string) => void;
  error?: string;
  required?: boolean;
  inputId?: string;
  numberRef?: Ref<HTMLInputElement>;
  placeholder?: string;
  maxLength?: number;
}

/**
 * Campo compuesto del Home: selector de tipo de documento pegado al input,
 * tal como aparece en el Figma (bordes compartidos, esquinas redondeadas en los extremos).
 */
export function DocumentField({
  label,
  type,
  number,
  onTypeChange,
  onNumberChange,
  error,
  required,
  inputId,
  numberRef,
  placeholder = 'Nro. de documento',
  maxLength,
}: DocumentFieldProps) {
  const reactId = useId();
  const id = inputId ?? reactId;
  const borderColor = error ? 'border-rimac-red' : 'border-border-strong';

  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className="font-sans text-[14px] leading-4 font-semibold tracking-[0.2px] text-ink"
        >
          {label}
          {required && <span className="ml-0.5 text-rimac-red">*</span>}
        </label>
      )}
      <div className={cn('flex w-full overflow-hidden rounded-md border', borderColor)}>
        <div className="relative w-[120px] shrink-0 border-r border-border-strong/40">
          <select
            aria-label="Tipo de documento"
            value={type}
            onChange={(e) => onTypeChange(e.target.value as DocumentType)}
            className="h-full w-full appearance-none bg-white px-3 py-[10px] pr-9 font-sans text-[16px] text-ink outline-none focus:bg-rimac-blue/5"
          >
            {DOC_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            className="text-ink pointer-events-none absolute top-1/2 right-2 -translate-y-1/2"
            width={20}
            height={20}
          />
        </div>
        <input
          id={id}
          ref={numberRef}
          inputMode="numeric"
          autoComplete="off"
          value={number}
          onChange={(e) => onNumberChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-invalid={error ? 'true' : undefined}
          className="w-full flex-1 bg-white px-3 py-[10px] font-sans text-[16px] leading-7 text-ink outline-none placeholder:text-n500"
        />
      </div>
      {error && <p className="text-[12px] leading-4 text-rimac-red">{error}</p>}
    </div>
  );
}
