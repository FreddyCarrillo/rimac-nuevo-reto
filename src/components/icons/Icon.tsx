import type { SVGProps } from 'react';

/**
 * Set mínimo de iconos inline (no dependemos de URLs externas del MCP de Figma,
 * que caducan en 7 días y romperían el build desplegado).
 */

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden {...base} strokeWidth={2.5} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden {...base} {...props}>
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden {...base} {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden {...base} strokeWidth={2.5} {...props}>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function FamilyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" aria-hidden {...props}>
      <circle cx="9" cy="7" r="3.5" />
      <path d="M2 21c0-3.6 3.1-6.5 7-6.5s7 2.9 7 6.5z" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M13 21c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5z" />
    </svg>
  );
}

// — Iconos pequeños para los bullets del PlanCard mobile —

export function DoctorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden {...props}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 21c0-3.5 3-6.5 7-6.5s7 3 7 6.5z" />
    </svg>
  );
}

export function LaptopIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden {...props}>
      <path d="M5 4.5h14a1.2 1.2 0 0 1 1.2 1.2v9.6a1.2 1.2 0 0 1-1.2 1.2H5a1.2 1.2 0 0 1-1.2-1.2V5.7A1.2 1.2 0 0 1 5 4.5zM2.5 17.5h19l-.8 1.6a1 1 0 0 1-.9.6H4.2a1 1 0 0 1-.9-.6z" />
    </svg>
  );
}

export function HospitalBuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden {...props}>
      <path d="M4 6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V21H4z" />
      <path d="M11 9h2v3h3v2h-3v3h-2v-3H8v-2h3z" fill="#fff" />
    </svg>
  );
}

export function PillIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden {...props}>
      <path d="M10.4 2.6a4.8 4.8 0 0 1 6.8 6.8L11 15.6a4.8 4.8 0 0 1-6.8-6.8zM8.2 11.2l5.6-5.6-2.4-2.4a3.7 3.7 0 0 0-5.2 5.2z" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden {...props}>
      <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z" />
      <path
        d="m8.5 12 2.5 2.5L15.5 9.5"
        stroke="#fff"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
