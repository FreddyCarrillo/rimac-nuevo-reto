import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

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
