import { useNavigate } from 'react-router';
import { BackButton } from '@/components/BackButton';
import { Card } from '@/components/ui/Card';
import { FamilyIcon } from '@/components/icons/Icon';
import { useQuote } from '@/hooks/useQuote';

export function SummaryPage() {
  const navigate = useNavigate();
  const { state } = useQuote();

  // El guard de la ruta garantiza estos campos, pero mantenemos defensa para narrow de TS.
  if (!state.user || !state.form || !state.selectedPlan) return null;

  const fullName = `${state.user.name} ${state.user.lastName}`.trim();
  const { documentType, documentNumber, phone } = state.form;
  const { plan, finalPrice } = state.selectedPlan;

  return (
    <section className="mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-6 py-10 sm:px-12 lg:px-12 lg:py-16 2xl:px-[216px]">
      <BackButton onClick={() => navigate('/planes')} className="hidden lg:inline-flex" />

      <h1 className="font-display text-n700 text-[28px] leading-9 font-bold tracking-[-0.4px] sm:text-[40px] sm:leading-[48px] sm:tracking-[-0.6px]">
        Resumen del seguro
      </h1>

      <Card shadow="sm" className="flex w-full flex-col gap-4 px-6 py-6 sm:px-8">
        <header className="flex flex-col gap-2">
          <span className="font-display text-n700 text-[10px] leading-4 font-black tracking-[0.8px] uppercase">
            Precios calculados para:
          </span>
          <div className="flex items-center gap-3">
            <FamilyIcon className="text-n700 shrink-0" />
            <p className="font-display text-n700 text-[20px] leading-7 font-bold tracking-[-0.2px]">
              {fullName}
            </p>
          </div>
        </header>

        <hr className="border-0 border-t border-n400" />

        <SummaryBlock title="Responsable de pago">
          <p>{documentType}: {documentNumber}</p>
          <p>Celular: {phone}</p>
        </SummaryBlock>

        <SummaryBlock title="Plan elegido">
          <p>{plan.name.trim()}</p>
          <p>Costo del Plan: ${formatPrice(finalPrice)} al mes</p>
        </SummaryBlock>
      </Card>
    </section>
  );
}

function SummaryBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="font-display text-n700 text-[16px] leading-6 font-bold tracking-[0.2px]">
        {title}
      </h2>
      <div className="font-display text-n700 text-[14px] leading-6 tracking-[0.1px]">{children}</div>
    </div>
  );
}

function formatPrice(price: number): string {
  return Number.isInteger(price) ? String(price) : price.toFixed(2).replace(/\.?0+$/, '');
}
