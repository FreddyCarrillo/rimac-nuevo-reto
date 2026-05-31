import { cn } from '@/utils/cn';

interface HeroIllustrationProps {
  variant: 'desktop' | 'mobile';
}

/**
 * Foto del hero, recortada en burbuja redondeada como en el Figma.
 * En desktop ocupa una columna completa; en mobile va al costado del headline.
 */
export function HeroIllustration({ variant }: HeroIllustrationProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-n200',
        variant === 'desktop'
          ? 'aspect-[480/560] w-full rounded-[40px]'
          : 'aspect-square w-full rounded-[20px]',
      )}
    >
      <img
        src="/hero.jpg"
        alt="Familia compartiendo un momento juntos"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
