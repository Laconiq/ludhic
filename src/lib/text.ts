/**
 * Aplatit les sauts de ligne et coupe sur une frontière de mot plutôt qu'en
 * plein milieu (« prenant pla... »). Sert aux meta descriptions.
 */
export function truncateAtWord(raw: string, max: number): string {
  const text = raw.replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '')}…`;
}
