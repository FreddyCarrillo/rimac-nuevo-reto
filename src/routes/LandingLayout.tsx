import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { PageShell } from '@/components/layout/PageShell';
import { RouteFallback } from '@/components/RouteFallback';

export function LandingLayout() {
  return (
    <PageShell>
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
    </PageShell>
  );
}
