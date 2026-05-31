import { Routes, Route, Navigate } from 'react-router';
import { LandingLayout } from '@/routes/LandingLayout';
import { WizardLayout } from '@/routes/WizardLayout';
import { RequireQuoteStart } from '@/routes/RequireQuoteStart';
import { BackButton } from '@/components/BackButton';
import { HomePage } from '@/features/quote/Home/HomePage';
import { PlansPage } from '@/features/quote/Plans/PlansPage';

export function App() {
  return (
    <Routes>
      <Route element={<LandingLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>
      <Route element={<WizardLayout />}>
        <Route
          path="/planes"
          element={
            <RequireQuoteStart>
              <PlansPage />
            </RequireQuoteStart>
          }
        />
        <Route
          path="/resumen"
          element={
            <RequireQuoteStart requirePlan>
              <ResumenPlaceholder />
            </RequireQuoteStart>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function ResumenPlaceholder() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-12">
      <BackButton />
      <h1 className="text-n700 mt-6 font-display text-3xl font-bold">Resumen (próximo bloque)</h1>
    </section>
  );
}
