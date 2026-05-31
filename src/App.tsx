import { Routes, Route, Navigate } from 'react-router';
import { LandingLayout } from '@/routes/LandingLayout';
import { WizardLayout } from '@/routes/WizardLayout';
import { BackButton } from '@/components/BackButton';
import { HomePage } from '@/features/quote/Home/HomePage';

export function App() {
  return (
    <Routes>
      <Route element={<LandingLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>
      <Route element={<WizardLayout />}>
        <Route path="/planes" element={<PlanesPlaceholder />} />
        <Route path="/resumen" element={<ResumenPlaceholder />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function PlanesPlaceholder() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-12">
      <BackButton />
      <h1 className="text-n700 mt-6 font-display text-3xl font-bold">Planes (próximo bloque)</h1>
    </section>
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
