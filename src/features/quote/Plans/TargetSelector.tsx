import { RadioCard } from '@/components/RadioCard';
import type { QuoteTarget } from '@/types/quote';

interface TargetSelectorProps {
  firstName: string;
  value: QuoteTarget | null;
  onChange: (value: QuoteTarget) => void;
}

export function TargetSelector({ firstName, value, onChange }: TargetSelectorProps) {
  return (
    <section className="mx-auto flex max-w-[540px] flex-col gap-8 text-center">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-n700 text-[28px] leading-9 font-bold tracking-[-0.4px] sm:text-[40px] sm:leading-[48px] sm:tracking-[-0.6px]">
          {firstName} ¿Para quién deseas cotizar?
        </h1>
        <p className="font-display text-n700 text-[14px] leading-6 sm:text-[16px] sm:leading-7 sm:tracking-[0.1px]">
          Selecciona la opción que se ajuste más a tus necesidades.
        </p>
      </header>
      <div
        role="radiogroup"
        aria-label="¿Para quién deseas cotizar?"
        className="grid gap-6 sm:grid-cols-2"
      >
        <RadioCard
          name="quote-target"
          value="self"
          checked={value === 'self'}
          onChange={(v) => onChange(v as QuoteTarget)}
          title="Para mí"
          description="Cotiza tu seguro de salud y agrega familiares si así lo deseas."
          icon={
            <img
              src="/IcProtectionLight.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12"
            />
          }
        />
        <RadioCard
          name="quote-target"
          value="other"
          checked={value === 'other'}
          onChange={(v) => onChange(v as QuoteTarget)}
          title="Para alguien más"
          description="Realiza una cotización para alguien diferente a ti."
          icon={
            <img
              src="/IcAddUserLight.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12"
            />
          }
        />
      </div>
    </section>
  );
}
