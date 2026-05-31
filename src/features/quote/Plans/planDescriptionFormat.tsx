import type { ReactNode } from 'react';
import {
  DoctorIcon,
  HospitalBuildingIcon,
  LaptopIcon,
  PillIcon,
  ShieldCheckIcon,
} from '@/components/icons/Icon';

/**
 * El API devuelve cada bullet como string plano, pero el Figma muestra una
 * porción específica en negrita (no siempre al inicio — "Atención médica en
 * más de 200 clínicas del país" pone en negrita el final, no el principio).
 *
 * Como no hay markup en la respuesta, mantenemos un mapa explícito de
 * `descripción → substring a negrita` para las descripciones conocidas del API.
 * Si una descripción no está mapeada, se renderiza plana — fallback seguro.
 *
 * Si la API algún día devuelve `{ text, bold?: string[] }` o markdown, esta
 * función se simplifica a un parser y se borra el mapa.
 */
const BOLD_BY_DESCRIPTION: Record<string, string> = {
  'Médico general a domicilio por S/20 y medicinas cubiertas al 100%.':
    'Médico general a domicilio',
  'Videoconsulta y orientación telefónica  al 100% en medicina general + pediatría.':
    'Videoconsulta',
  'Indemnización de S/300 en caso de hospitalización por más de un día.': 'Indemnización',
  'Consultas en clínica para cualquier especialidad.': 'Consultas en clínica',
  'Medicinas y exámenes derivados cubiertos al 80%.': 'Medicinas y exámenes',
  'Atención médica en más de 200 clínicas del país.': 'más de 200 clínicas del país.',
  'Un Chequeo preventivo general de manera presencial o virtual.':
    'Un Chequeo preventivo general',
  'Acceso a Vacunas en el Programa del MINSA en centros privados.': 'Vacunas',
  'Incluye todos los beneficios del Plan en Casa.': 'Incluye todos los beneficios del Plan en Casa.',
  'Videoconsulta con especialistas de psicología y nutrición.': 'Videoconsulta',
  'Acceso a videos y recursos sobre bienestar.': 'videos y recursos',
  'Descuentos en más de 50 locales de gimnasio.': 'Descuentos',
  'Beneficios exclusivos en alimentos nutricionales y complementos.': 'Beneficios exclusivos',
};

/**
 * Devuelve la descripción con la porción mapeada envuelta en `<strong>`.
 * Si no hay mapping → string plano sin envoltorios.
 */
export function formatPlanDescription(description: string): ReactNode {
  const trimmed = description.trim();
  const boldPart = BOLD_BY_DESCRIPTION[trimmed];
  if (!boldPart) return description;

  const idx = trimmed.indexOf(boldPart);
  if (idx === -1) return description;

  const before = trimmed.slice(0, idx);
  const after = trimmed.slice(idx + boldPart.length);

  return (
    <>
      {before}
      <strong className="font-bold">{boldPart}</strong>
      {after}
    </>
  );
}

/**
 * Devuelve el icono ilustrativo del bullet (solo se usa en mobile, sustituye
 * al punto nativo del list-disc). Match por palabras clave en la descripción.
 */
export function getDescriptionIcon(description: string): ReactNode {
  const lower = description.toLowerCase();
  if (lower.includes('videoconsulta') || lower.includes('orientación') || lower.includes('videos')) {
    return <LaptopIcon />;
  }
  if (lower.includes('vacuna') || lower.includes('medicina') || lower.includes('exámenes')) {
    return <PillIcon />;
  }
  if (
    lower.includes('clínica') ||
    lower.includes('clinica') ||
    lower.includes('hospital') ||
    lower.includes('indemnización')
  ) {
    return <HospitalBuildingIcon />;
  }
  if (
    lower.includes('médico') ||
    lower.includes('medico') ||
    lower.includes('chequeo') ||
    lower.includes('especialistas')
  ) {
    return <DoctorIcon />;
  }
  // Fallback: "Incluye todos los beneficios...", "Descuentos en gimnasio...", etc.
  return <ShieldCheckIcon />;
}
