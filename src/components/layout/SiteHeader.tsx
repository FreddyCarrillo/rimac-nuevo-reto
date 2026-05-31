import { Link } from 'react-router';
import { PhoneIcon } from '@/components/icons/Icon';
import { RimacLogo } from '@/components/icons/RimacLogo';

export function SiteHeader() {
  return (
    <header className="w-full border-b border-n200 bg-white">
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 py-3 sm:px-12 lg:px-[120px]">
        <Link to="/" aria-label="Ir al inicio" className="inline-flex items-center">
          <RimacLogo />
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <p className="hidden text-right font-sans text-[12px] leading-4 font-semibold tracking-[0.2px] text-ink sm:block">
            ¡Compra por este medio!
          </p>
          <a
            href="tel:014116001"
            className="inline-flex items-center gap-2 font-display text-[16px] font-bold tracking-[0.4px] text-ink hover:text-rimac-red sm:text-[18px]"
          >
            <PhoneIcon className="text-ink" width={20} height={20} />
            (01) 411 6001
          </a>
        </div>
      </div>
    </header>
  );
}
