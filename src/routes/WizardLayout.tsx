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

  // En mobile la flecha del stepper reemplaza al BackButton de la página.
  const handleBack = () => {
    navigate(isPlanes ? '/' : '/planes');
  };

  // En /resumen NO mostramos el variant mobile (vista final no requiere barra
  // de progreso ni flecha en mobile), pero el desktop sigue mostrando los
  // círculos con paso 2 activo.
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
