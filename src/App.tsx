import { Routes, Route, Navigate } from 'react-router';
import { LandingLayout } from '@/routes/LandingLayout';
import { WizardLayout } from '@/routes/WizardLayout';
import { RequireQuoteStart } from '@/routes/RequireQuoteStart';
import { HomePage } from '@/features/quote/Home/HomePage';
import { PlansPage } from '@/features/quote/Plans/PlansPage';
import { SummaryPage } from '@/features/quote/Summary/SummaryPage';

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
