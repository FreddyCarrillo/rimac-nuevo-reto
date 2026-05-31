import { Outlet, useLocation } from 'react-router';
import { PageShell } from '@/components/layout/PageShell';
import { Stepper, type Step } from '@/components/Stepper';

const STEPS: ReadonlyArray<Step> = [
  { id: 'planes', label: 'Planes y coberturas' },
  { id: 'resumen', label: 'Resumen' },
];

export function WizardLayout() {
  const { pathname } = useLocation();
  const current = pathname.startsWith('/resumen') ? 1 : 0;

  return (
    <PageShell slotTop={<Stepper steps={STEPS} current={current} />}>
      <Outlet />
    </PageShell>
  );
}
