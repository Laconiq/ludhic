// Classes et réglages communs aux paires de composants .astro / îlot Preact
// (GamingButton, GenreBadge, GameCard). Les deux variantes d'une paire
// doivent produire le même HTML : ce qui les définit vit ici, une seule fois.

export type GamingButtonSize = 'sm' | 'md' | 'lg';

const GAMING_BUTTON_SIZES: Record<GamingButtonSize, string> = {
  sm: 'px-5 py-2',
  md: 'px-6 py-3',
  lg: 'px-8 py-4 text-lg',
};

const GAMING_BUTTON_BASE = [
  'relative overflow-hidden cursor-pointer rounded-lg',
  'bg-[linear-gradient(135deg,var(--bg-tertiary)_0%,var(--bg-secondary)_100%)]',
  'border border-[var(--border-primary)]',
  'text-[var(--text-primary)] font-gaming uppercase',
  'transition-all duration-300',
  'hover:border-[var(--primary-blue)] hover:shadow-[0_0_20px_rgba(49,70,128,0.3)] hover:text-[var(--primary-blue)] hover:-translate-y-0.5',
  "before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full",
  'before:bg-[linear-gradient(90deg,transparent,rgba(45,66,126,0.2),transparent)]',
  'before:transition-[left] before:duration-500',
  'hover:before:left-full',
].join(' ');

export function gamingButtonClass(size?: GamingButtonSize, extra = ''): string {
  return [GAMING_BUTTON_BASE, size && GAMING_BUTTON_SIZES[size], extra].filter(Boolean).join(' ');
}

export const GENRE_BADGE_CARD_CLASS =
  'bg-[var(--bg-tertiary)] border border-[var(--border-primary)] text-[var(--text-primary)] font-gaming font-medium text-[0.7rem] uppercase tracking-[0.05em] px-3 py-1 rounded-full';

export const CARD_MAX_VISIBLE_GENRES = 3;

const CARD_DESCRIPTION_MAX_LENGTH = 140;

export function cardDescription(longDescription: string): string {
  return longDescription.length > CARD_DESCRIPTION_MAX_LENGTH
    ? longDescription.slice(0, CARD_DESCRIPTION_MAX_LENGTH) + '...'
    : longDescription;
}
