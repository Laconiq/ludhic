import type { GameData } from '@/types/game';

const SHARED_GENRE_SCORE = 3;
const SAME_YEAR_SCORE = 1;

/** Les jeux les plus proches de `target` : genres en commun d'abord, puis même promotion. */
export function getRelatedGames(target: GameData, games: GameData[], limit = 4): GameData[] {
  return games
    .filter((game) => game.id !== target.id)
    .map((game) => {
      const sharedGenres = game.genres.filter((genre) => target.genres.includes(genre)).length;
      const score = sharedGenres * SHARED_GENRE_SCORE + (game.year === target.year ? SAME_YEAR_SCORE : 0);
      return { game, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((scored) => scored.game);
}
