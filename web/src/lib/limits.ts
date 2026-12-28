/**
 * How long visitors' messages may be. The forms and the API routes both use these numbers,
 * so a form can explain a problem before sending.
 */
export const LIMITS = {
  feedback: { min: 1, max: 2000 },
  riddle: { min: 10, max: 500 },
  question: { min: 5, max: 500 },
  fullName: { min: 2, max: 50 },
} as const;

/** Explains what is wrong with a text's length, or returns null when it is fine. */
export function lengthProblem(label: string, text: string, field: keyof typeof LIMITS, locale: string): string | null {
  const { min, max } = LIMITS[field];
  const length = text.trim().length;
  if (length >= min && length <= max) return null;
  const n = (value: number) => value.toLocaleString(locale === 'np' ? 'ne-NP' : 'en-US');
  if (length > max) {
    return locale === 'np'
      ? `${label} धेरै लामो भयो: ${n(length)} अक्षर। बढीमा ${n(max)} अक्षर लेख्नुहोस्।`
      : `${label} is too long: ${n(length)} characters. The limit is ${n(max)}.`;
  }
  return locale === 'np'
    ? `${label} धेरै छोटो भयो। कम्तीमा ${n(min)} अक्षर लेख्नुहोस्।`
    : `${label} is too short. Write at least ${n(min)} characters.`;
}
