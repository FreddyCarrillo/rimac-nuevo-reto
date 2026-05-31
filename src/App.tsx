import { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import { LandingLayout } from '@/routes/LandingLayout';
import { WizardLayout } from '@/routes/WizardLayout';
import { RequireQuoteStart } from '@/routes/RequireQuoteStart';

// Code-splitting por ruta: cada paso del wizard llega como chunk independiente.
// Esto baja el tiempo de carga inicial del Home (no descarga PlansPage ni SummaryPage
// hasta que el usuario navega). El <Suspense> vive dentro de cada layout para que
// el header/footer no parpadeen mientras llega el chunk.
const HomePage = lazy(() =>
  import('@/features/quote/Home/HomePage').then((m) => ({ default: m.HomePage })),
);
const PlansPage = lazy(() =>
  import('@/features/quote/Plans/PlansPage').then((m) => ({ default: m.PlansPage })),
);
const SummaryPage = lazy(() =>
  import('@/features/quote/Summary/SummaryPage').then((m) => ({ default: m.SummaryPage })),
);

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
              <SummaryPage />
            </RequireQuoteStart>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
