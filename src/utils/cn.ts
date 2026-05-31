/**
 * Mini className merger sin dependencias.
 * Acepta strings / falsy y los une con espacios.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
