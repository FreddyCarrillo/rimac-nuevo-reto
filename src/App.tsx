import { Routes, Route, Navigate } from 'react-router';
import { LandingLayout } from '@/routes/LandingLayout';
import { WizardLayout } from '@/routes/WizardLayout';
import { Button } from '@/components/ui/Button';
import { BackButton } from '@/components/BackButton';

export function App() {
  return (
    <Routes>
      <Route element={<LandingLayout />}>
        <Route path="/" element={<HomePlaceholder />} />
      </Route>
      <Route element={<WizardLayout />}>
        <Route path="/planes" element={<PlanesPlaceholder />} />
        <Route path="/resumen" element={<ResumenPlaceholder />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function HomePlaceholder() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-16">
      <h1 className="font-display text-n700 text-4xl font-bold">Home (placeholder)</h1>
      <p className="text-n600 mt-2">Bloque 2 — design system listo.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="dark" size="lg">
          Cotiza aquí
        </Button>
        <Button variant="red">Seleccionar Plan</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </section>
  );
}

function PlanesPlaceholder() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-12">
      <BackButton />
      <h1 className="font-display text-n700 mt-6 text-3xl font-bold">Planes (placeholder)</h1>
    </section>
  );
}

function ResumenPlaceholder() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-12">
      <BackButton />
      <h1 className="font-display text-n700 mt-6 text-3xl font-bold">Resumen (placeholder)</h1>
    </section>
  );
}
