import type { ImageMetadata } from 'astro';
import { getAllImageUrls, getLogoUrl, getMainImageUrl } from '@/lib/images';

// Les visuels de jeu vivent sous `src/assets/games/<slug>/...` pour qu'Astro
// les traite au build (redimensionnement, conversion de format, hash de
// nom de fichier). `games.json` référence toujours ces mêmes fichiers par
// leur chemin `/games/<slug>/...` (convention héritée de `public/`) : cette
// table fait la correspondance entre les deux.
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/games/**/*.{webp,png,jpg,jpeg}',
  { eager: true }
);

const byPublicPath = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  const publicPath = path.replace('/src/assets', '');
  byPublicPath.set(publicPath, mod.default);
}

function resolveGameImage(publicPath: string): ImageMetadata {
  const image = byPublicPath.get(publicPath);
  if (!image) {
    throw new Error(`Image introuvable dans src/assets/games : ${publicPath}`);
  }
  return image;
}

// Points d'entrée par jeu : l'appelant ne manipule jamais le chemin de
// convention, qui ne correspond à aucun fichier servi.

export function getGameMainImage(contentFolder: string): ImageMetadata {
  return resolveGameImage(getMainImageUrl(contentFolder));
}

export function getGameLogo(contentFolder: string): ImageMetadata {
  return resolveGameImage(getLogoUrl(contentFolder));
}

export function getGameScreenshots(contentFolder: string, imageCount: number): ImageMetadata[] {
  return getAllImageUrls(contentFolder, imageCount).map(resolveGameImage);
}
