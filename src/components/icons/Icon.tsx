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
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden {...base} {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden {...base} {...props}>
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

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden {...base} strokeWidth={2.5} {...props}>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function FamilyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M14 20c0-2.5 1.6-4.5 4-4.5s4 2 4 4.5" />
    </svg>
  );
}

export function ProtectionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} aria-hidden {...base} strokeWidth={2} {...props}>
      <path d="M24 6 8 12v10c0 9 6.6 15.5 16 20 9.4-4.5 16-11 16-20V12L24 6Z" />
      <circle cx="24" cy="22" r="3" fill="#ff1c44" stroke="none" />
      <path d="M24 25v6" stroke="#ff1c44" strokeWidth={3} />
    </svg>
  );
}

export function AddUserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} aria-hidden {...base} strokeWidth={2} {...props}>
      <circle cx="20" cy="18" r="7" />
      <path d="M6 40c0-7 6-12 14-12 3 0 5.7.8 8 2.2" />
      <circle cx="36" cy="36" r="7" fill="#ff1c44" stroke="none" />
      <path d="M33 36h6M36 33v6" stroke="#fff" strokeWidth={2.4} />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 56 56" width={56} height={56} aria-hidden {...base} strokeWidth={2.5} {...props}>
      <path d="M8 26 28 8l20 18v22a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V26Z" />
      <circle cx="42" cy="44" r="5" fill="#ff1c44" stroke="none" />
      <path d="M42 41v6M39 44h6" stroke="#fff" strokeWidth={2} />
    </svg>
  );
}

export function HospitalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 56 56" width={56} height={56} aria-hidden {...base} strokeWidth={2.5} {...props}>
      <rect x="8" y="14" width="40" height="36" rx="2" />
      <path d="M28 22v12M22 28h12" stroke="#ff1c44" strokeWidth={3} />
      <path d="M16 50V40M40 50V40" />
    </svg>
  );
}
