import { Outlet } from 'react-router';
import { PageShell } from '@/components/layout/PageShell';

export function LandingLayout() {
  return (
    <PageShell>
      <Outlet />
    </PageShell>
  );
}
