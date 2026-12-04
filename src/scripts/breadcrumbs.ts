/**
 * Хлібні крихти (рішення Івана 04.12): видимий ланцюжок на лендингах послуг і розмітка BreadcrumbList
 * для лендингів і сторінок лікарів. Останній пункт — поточна сторінка (у видимому ланцюжку без посилання).
 */
export type Crumb = { name: string; path: string };

const SITE = 'https://ukrselt.com';

export function breadcrumbSchema(crumbs: Crumb[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, SITE).href,
    })),
  };
}
