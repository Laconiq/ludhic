import { getImage } from 'astro:assets';
import { getGameLogo, getGameMainImage } from '@/lib/assetImages';
import { absoluteUrl } from '@/lib/urls';
import type { GameData, GameWithImages } from '@/types/game';

/**
 * Précalcule au build les URL optimisées (main + logo) pour une liste de
 * jeux, afin de les passer en props aux îlots Preact (GameGrid, FilterBar)
 * qui ne peuvent pas appeler `astro:assets` eux-mêmes côté client.
 */
export async function withResolvedImages(games: GameData[]): Promise<GameWithImages[]> {
  return Promise.all(
    games.map(async (game) => {
      const [main, logo] = await Promise.all([
        getImage({ src: getGameMainImage(game.contentFolder), width: 640, format: 'webp' }),
        // Hauteur seule : la contrainte CSS dominante du badge (GameCardIsland)
        // est `h-8`/`max-h-full`. Forcer width+height distordrait les logos
        // dont le ratio source ne colle pas à 64:32.
        getImage({ src: getGameLogo(game.contentFolder), height: 32, format: 'webp' }),
      ]);
      return {
        ...game,
        mainImage: { src: main.src, width: main.attributes.width as number, height: main.attributes.height as number },
        logoImage: { src: logo.src, width: logo.attributes.width as number, height: 32 },
      };
    })
  );
}

/**
 * URL absolues de la capture principale et du logo, telles que publiées dans
 * le JSON-LD de la fiche jeu et dans le sitemap : les deux doivent annoncer
 * exactement les mêmes fichiers.
 */
export async function getGameSchemaImages(game: GameData): Promise<{ main: string; logo: string }> {
  const [main, logo] = await Promise.all([
    getImage({ src: getGameMainImage(game.contentFolder), width: 1200, format: 'webp' }),
    getImage({ src: getGameLogo(game.contentFolder), width: 512, format: 'webp' }),
  ]);
  return { main: absoluteUrl(main.src), logo: absoluteUrl(logo.src) };
}
