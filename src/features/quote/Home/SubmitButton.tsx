import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/Button';

/**
 * Botón de submit del Home. Lee `pending` desde useFormStatus para mostrar
 * estado "Cotizando..." automáticamente mientras la action de useActionState corre.
 * Debe vivir dentro de un <form> que llame a useFormStatus() (es decir, este form).
 */
export function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="dark"
      size="lg"
      className="w-full lg:w-auto lg:self-start"
      disabled={disabled || pending}
      aria-busy={pending}
    >
      {pending ? 'Cotizando…' : 'Cotiza aquí'}
    </Button>
  );
}
