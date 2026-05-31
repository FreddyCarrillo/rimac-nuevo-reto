import type { ReactNode } from 'react';
import { HomeIcon, HospitalIcon, ProtectionIcon } from '@/components/icons/Icon';

/**
 * Asociamos cada plan a un icono según palabras clave en el nombre.
 * Si en el futuro la API añade un icono propio, se reemplaza esta función por una
 * lectura directa de `plan.icon`.
 */
export function getPlanIcon(planName: string): ReactNode {
  const name = planName.toLowerCase();
  if (name.includes('clínica') || name.includes('clinica') || name.includes('hospital')) {
    return <HospitalIcon className="text-rimac-red" />;
  }
  if (name.includes('chequeo') || name.includes('bienestar')) {
    return <ProtectionIcon className="text-rimac-red" />;
  }
  return <HomeIcon className="text-rimac-red" />;
}

/**
 * Heurística para el badge "Plan recomendado": el plan más completo
 * (mayor precio entre los disponibles). El Figma marca "Plan en Casa y Clínica"
 * como recomendado y, casualmente, también es el más caro de la lista.
 */
export function pickRecommendedPlanName(plans: ReadonlyArray<{ name: string; price: number }>): string | null {
  if (plans.length === 0) return null;
  const top = plans.reduce((best, p) => (p.price > best.price ? p : best));
  return top.name;
}
