import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/Button';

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
