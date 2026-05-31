import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

/**
 * Shell de toda página: Header arriba (sticky no, fijo en flow), contenido y footer.
 * El `slotTop` se renderiza pegado al header (usado para el Stepper en el flujo de cotización).
 */
export function PageShell({
  children,
  slotTop,
}: {
  children: ReactNode;
  slotTop?: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-n50">
      <SiteHeader />
      {slotTop}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
