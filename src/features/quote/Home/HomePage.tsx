import { useActionState, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { DocumentField } from '@/components/ui/DocumentField';
import { useQuote } from '@/hooks/useQuote';
import { fetchUser } from '@/services/quoteApi';
import { validateQuoteForm } from '@/utils/validation';
import type { DocumentType, QuoteForm } from '@/types/quote';
import { SubmitButton } from './SubmitButton';
import { HeroIllustration } from './HeroIllustration';

const INITIAL_FORM: QuoteForm = {
  documentType: 'DNI',
  documentNumber: '',
  phone: '',
  acceptedPrivacy: false,
  acceptedCommercial: false,
};

type TouchedMap = Partial<Record<keyof QuoteForm, boolean>>;

export function HomePage() {
  const navigate = useNavigate();
  const { actions } = useQuote();
  const [form, setForm] = useState<QuoteForm>(INITIAL_FORM);
  const [touched, setTouched] = useState<TouchedMap>({});

  const errors = validateQuoteForm(form);
  const isValid = Object.keys(errors).length === 0;

  const [submitError, submitAction] = useActionState<string | null, FormData>(
    async (_prev) => {
      if (!isValid) return 'Revisa los campos del formulario.';
      try {
        const user = await fetchUser();
        actions.setForm(form);
        actions.setUser(user);
        navigate('/planes');
        return null;
      } catch (err) {
        return err instanceof Error
          ? `No pudimos cargar tus datos: ${err.message}`
          : 'Ocurrió un error inesperado. Intenta nuevamente.';
      }
    },
    null,
  );

  const docMax = form.documentType === 'DNI' ? 8 : 9;
  const showError = (field: keyof QuoteForm) =>
    touched[field] && errors[field] ? errors[field] : undefined;

  const onBlur = (field: keyof QuoteForm) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    // Si el usuario hace submit con campos sin tocar, marcamos todo para revelar errores.
    if (!isValid) {
      event.preventDefault();
      setTouched({
        documentNumber: true,
        phone: true,
        acceptedPrivacy: true,
        acceptedCommercial: true,
      });
    }
  };

  return (
    <section className="mx-auto w-full max-w-[1360px] px-6 pt-6 pb-16 sm:px-12 lg:px-[120px] lg:pt-8 lg:pb-20">
      <div className="grid items-start gap-10 lg:grid-cols-[480px_minmax(0,1fr)] lg:gap-[128px]">
        {/* Hero image: layout cambia entre mobile (al costado del headline) y desktop (columna izq.) */}
        <div className="hidden lg:block">
          <HeroIllustration variant="desktop" />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-3 lg:items-end lg:gap-6">
            <div className="flex flex-1 flex-col items-start gap-4">
              <span className="bg-tag-promo inline-flex items-center rounded-[4px] px-2 py-[2px] font-sans text-[12px] leading-4 font-bold tracking-[0.4px] text-ink lg:text-[14px]">
                Seguro Salud Flexible
              </span>
              <h1 className="font-sans text-ink text-[28px] leading-9 font-bold lg:text-[52px] lg:leading-[60px]">
                Creado para ti y tu familia
              </h1>
            </div>
            <div className="block w-[150px] shrink-0 lg:hidden">
              <HeroIllustration variant="mobile" />
            </div>
          </div>

          <hr className="border-0 border-t border-n300 lg:hidden" />

          <p className="font-sans text-[14px] leading-5 font-semibold tracking-[0.2px] text-ink lg:text-[14px]">
            Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra asesoría, 100% online.
          </p>

          <form
            action={submitAction}
            onSubmit={handleFormSubmit}
            noValidate
            className="flex flex-col gap-4"
          >
            <DocumentField
              label="Documento"
              required
              type={form.documentType}
              number={form.documentNumber}
              onTypeChange={(documentType: DocumentType) =>
                setForm((p) => ({ ...p, documentType, documentNumber: '' }))
              }
              onNumberChange={(documentNumber) => {
                const onlyDigits = documentNumber.replace(/\D+/g, '');
                setForm((p) => ({ ...p, documentNumber: onlyDigits }));
                if (!touched.documentNumber) onBlur('documentNumber');
              }}
              maxLength={docMax}
              error={showError('documentNumber')}
            />

            <Input
              label="Celular"
              required
              inputMode="numeric"
              autoComplete="tel"
              maxLength={9}
              value={form.phone}
              onChange={(e) => {
                const onlyDigits = e.target.value.replace(/\D+/g, '');
                setForm((p) => ({ ...p, phone: onlyDigits }));
                if (!touched.phone) onBlur('phone');
              }}
              onBlur={() => onBlur('phone')}
              error={showError('phone')}
              placeholder="987654321"
            />

            <div className="mt-2 flex flex-col gap-3">
              <Checkbox
                checked={form.acceptedPrivacy}
                onChange={(e) => {
                  setForm((p) => ({ ...p, acceptedPrivacy: e.target.checked }));
                  onBlur('acceptedPrivacy');
                }}
                label={
                  <>
                    Acepto la <strong className="font-semibold underline">Política de Privacidad</strong>
                  </>
                }
                error={showError('acceptedPrivacy')}
              />
              <Checkbox
                checked={form.acceptedCommercial}
                onChange={(e) => {
                  setForm((p) => ({ ...p, acceptedCommercial: e.target.checked }));
                  onBlur('acceptedCommercial');
                }}
                label={
                  <>
                    Acepto la{' '}
                    <strong className="font-semibold underline">
                      Política Comunicaciones Comerciales
                    </strong>
                  </>
                }
                error={showError('acceptedCommercial')}
              />
              <p className="text-[12px] leading-5 font-semibold tracking-[0.1px] text-ink underline">
                Aplican Términos y Condiciones.
              </p>
            </div>

            {submitError && (
              <p role="alert" className="text-[14px] text-rimac-red">
                {submitError}
              </p>
            )}

            <SubmitButton disabled={!isValid} />
          </form>
        </div>
      </div>
    </section>
  );
}
