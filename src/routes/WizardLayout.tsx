import { Suspense } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { PageShell } from '@/components/layout/PageShell';
import { RouteFallback } from '@/components/RouteFallback';
import { Stepper, type Step } from '@/components/Stepper';

const STEPS: ReadonlyArray<Step> = [
  { id: 'planes', label: 'Planes y coberturas' },
  { id: 'resumen', label: 'Resumen' },
];

export function WizardLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isPlanes = pathname.startsWith('/planes');
  const current = isPlanes ? 0 : 1;

  const handleBack = () => {
    navigate(isPlanes ? '/' : '/planes');
  };

  return (
    <PageShell
      slotTop={
        <Stepper
          steps={STEPS}
          current={current}
          onBack={handleBack}
          showOnMobile={isPlanes}
        />
      }
    >
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
    </PageShell>
  );
}
