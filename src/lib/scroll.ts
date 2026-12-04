/** Fait défiler jusqu'à la section ; `false` si elle n'existe pas sur la page. */
export function scrollToSection(sectionId: string): boolean {
  const element = document.getElementById(sectionId);
  if (!element) return false;
  element.scrollIntoView({ behavior: 'smooth' });
  return true;
}
