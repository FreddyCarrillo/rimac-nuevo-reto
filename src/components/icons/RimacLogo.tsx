/**
 * Logotipo Rimac (inline SVG estilizado). Evitamos depender de assets externos
 * del MCP de Figma porque caducan en 7 días.
 */
export function RimacLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 40"
      role="img"
      aria-label="Rimac"
      className={className}
      width={73}
      height={28}
    >
      <text
        x="0"
        y="26"
        fontFamily="Lato, system-ui, sans-serif"
        fontWeight={900}
        fontStyle="italic"
        fontSize="28"
        fill="#ff1c44"
        letterSpacing="-1"
      >
        RIMAC
      </text>
      <path
        d="M 2 36 Q 28 26, 56 34 T 108 32"
        stroke="#ff1c44"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
