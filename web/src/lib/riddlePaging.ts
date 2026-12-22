import type { Riddle } from '@/app/data/gau-khane-katha/gau-khane-katha-type';

// No riddle data in this file, so browser code can import it without the full list.

/** Riddles shown per page of the "with answers" list. */
export const RIDDLES_PER_PAGE = 100;

/** The riddles in their stored order, without repeated questions. */
export function uniqueRiddles(riddles: Riddle[]): Riddle[] {
  const seen = new Set<string>();
  return riddles.filter((riddle) => {
    const key = riddle.question.trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** URL path of a page: page 1 is the base URL, later pages add "/2", "/3"… */
export const riddlePagePath = (page: number) =>
  page <= 1 ? '/gau-khane-katha-with-answers' : `/gau-khane-katha-with-answers/${page}`;
