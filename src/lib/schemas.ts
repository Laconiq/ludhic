import { absoluteUrl, gamePath } from '@/lib/urls';
import { getYoutubeEmbedUrl } from '@/lib/youtube';
import type { FaqItem } from '@/data/faq';
import type { GameData, JsonLdSchema } from '@/types/game';

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

interface ItemListOptions {
  name: string;
  description?: string;
}

export function createItemListSchema(games: Array<{ title: string }>, { name, description }: ItemListOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    ...(description && { "description": description }),
    "numberOfItems": games.length,
    "itemListElement": games.map((game, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": game.title,
      "url": absoluteUrl(gamePath(game.title))
    }))
  };
}

export function createFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
}

interface GameSchemaImages {
  /** URL absolue de la première capture, déjà résolue via astro:assets. */
  main: string;
  /** URL absolue du logo, déjà résolue via astro:assets. */
  logo: string;
  /** URL absolues de toutes les captures, déjà résolues via astro:assets. */
  screenshots: string[];
}

// Les URL d'images sont résolues par l'appelant (astro:assets ne tourne
// qu'au build/SSR) et passées ici déjà prêtes — cette fonction reste une
// fonction pure, sans dépendance à Astro.
export function createVideoGameSchema(game: GameData, images: GameSchemaImages) {
  const schema: JsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    "name": game.title,
    "description": game.longDescription,
    "url": absoluteUrl(gamePath(game.title)),
    "image": images.main,
    "screenshot": images.screenshots,
    "thumbnailUrl": images.logo,
    "dateCreated": `${game.year}`,
    "datePublished": `${game.year}-01-01`,
    "genre": game.genres,
    "applicationCategory": "Game",
    "operatingSystem": "Web",
    "creator": game.credits.map(member => ({
      "@type": "Person",
      "name": `${member.firstName} ${member.lastName}`,
      "jobTitle": member.roles[0] || "Contributeur"
    })),
    "publisher": {
      "@type": "Organization",
      "name": "Association Ludhic"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock"
    },
    "educationalUse": "Student Project",
    "inLanguage": "fr-FR"
  };

  // La page externe du jeu (itch.io, Steam, site dédié) déjà affichée en
  // bouton sur la fiche : la déclarer en sameAs relie les deux pour les
  // moteurs.
  if (game.customButton.enabled && game.customButton.link) {
    schema["sameAs"] = [game.customButton.link];
  }

  // Vidéo locale en priorité ; à défaut, l'embed YouTube.
  const embedUrl = game.youtubeUrl ? getYoutubeEmbedUrl(game.youtubeUrl) : null;
  const videoSource = game.hasVideo
    ? { "contentUrl": absoluteUrl(`${game.contentFolder}/video.webm`) }
    : embedUrl && { "embedUrl": embedUrl };

  if (videoSource) {
    schema["video"] = {
      "@type": "VideoObject",
      "name": `${game.title} - Gameplay`,
      "description": `Vidéo de gameplay du jeu ${game.title}`,
      ...videoSource,
      "thumbnailUrl": images.main,
      "uploadDate": `${game.year}-01-01`
    };
  }

  return schema;
}
