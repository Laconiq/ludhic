import gamesData from '@/data/games.json';
import type { GameData } from '@/types/game';

// Le catalogue typé, à importer côté build uniquement (pages, endpoints) :
// un îlot qui l'importerait embarquerait tout games.json dans son bundle.
export const games: GameData[] = gamesData;
