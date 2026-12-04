import { GENRE_BADGE_CARD_CLASS } from '@/lib/ui';

interface GenreBadgeProps {
  genre: string;
  showHash?: boolean;
}

// Variante Preact du badge « carte » de GenreBadge.astro, pour GameCardIsland.
// La variante « detail » (lien de la fiche jeu) n'existe qu'en .astro.
export default function GenreBadge({ genre, showHash = true }: GenreBadgeProps) {
  return (
    <span class={GENRE_BADGE_CARD_CLASS}>
      {showHash ? '#' : ''}{genre}
    </span>
  );
}
