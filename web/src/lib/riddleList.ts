import { riddlesData } from '@/app/data/gau-khane-katha/gau-khane-katha-data';
import type { Riddle } from '@/app/data/gau-khane-katha/gau-khane-katha-type';
import { RIDDLES_PER_PAGE, riddlePagePath, uniqueRiddles } from './riddlePaging';
import type { SiteLocale } from './site';

export { RIDDLES_PER_PAGE, riddlePagePath };

/** The locale's riddles in their stored order, without repeated questions. */
export function listRiddles(locale: SiteLocale): Riddle[] {
  return uniqueRiddles(riddlesData[locale] ?? []);
}

/** One riddle a day, changing at midnight in Nepal (5 hours 45 minutes ahead of UTC all year). */
export function riddleOfTheDay(locale: SiteLocale, now = Date.now()) {
  const day = Math.floor((now + 345 * 60_000) / 86_400_000);
  const all = listRiddles(locale);
  // A step with no common factor with the list length visits every riddle before repeating.
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  let step = 37;
  while (gcd(step, all.length) !== 1) step++;
  const index = (day * step) % all.length;
  return { riddle: all[index], page: Math.floor(index / RIDDLES_PER_PAGE) + 1 };
}

export function riddlePageCount(locale: SiteLocale): number {
  return Math.max(1, Math.ceil(listRiddles(locale).length / RIDDLES_PER_PAGE));
}

/** Riddles for page `page` (1-based), or null if that page doesn't exist. */
export function riddlesOnPage(locale: SiteLocale, page: number) {
  const all = listRiddles(locale);
  const pages = riddlePageCount(locale);
  if (!Number.isInteger(page) || page < 1 || page > pages) return null;
  const start = (page - 1) * RIDDLES_PER_PAGE;
  return { riddles: all.slice(start, start + RIDDLES_PER_PAGE), start, total: all.length, pages };
}
