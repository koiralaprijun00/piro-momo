import { act, render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { vi } from 'vitest';

import en from '../../messages/en.json';
import np from '../../messages/np.json';
import firstsEn from '../../messages/first-of-nepal-en.json';
import firstsNp from '../../messages/first-of-nepal-np.json';
import checklistEn from '../../messages/life-checklist-en.json';
import checklistNp from '../../messages/life-checklist-np.json';
import kingsEn from '../../messages/kings-of-nepal-en.json';
import kingsNp from '../../messages/kings-of-nepal-np.json';
import districtsEn from '../../messages/name-district-en.json';
import districtsNp from '../../messages/name-district-np.json';

/** The same merge app/[locale]/layout.tsx does. */
export const MESSAGES = {
  en: { ...en, ...firstsEn, ...checklistEn, ...kingsEn, ...districtsEn },
  np: { ...np, ...firstsNp, ...checklistNp, ...kingsNp, ...districtsNp },
};

export function renderPage(ui: React.ReactElement, locale: 'en' | 'np' = 'en') {
  return render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="Asia/Kathmandu">
      {ui}
    </NextIntlClientProvider>
  );
}

export const saved = (key: string) => JSON.parse(localStorage.getItem(key) ?? 'null');
export const save = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));

/** Another tab of the same browser changes a saved value: storage updates, then this tab is told. */
export function otherTabSaves(key: string, value: unknown) {
  const newValue = value === null ? null : JSON.stringify(value);
  if (newValue === null) localStorage.removeItem(key);
  else localStorage.setItem(key, newValue);
  act(() => {
    window.dispatchEvent(new StorageEvent('storage', { key, newValue }));
  });
}

/** A phone's share sheet that fails the given way. Returns the clipboard spy. */
export function stubShare(errorName: string) {
  const writeText = vi.fn(async () => {});
  const share = vi.fn(async () => {
    throw new DOMException('share failed', errorName);
  });
  Object.defineProperty(navigator, 'share', { value: share, configurable: true });
  Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true });
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  return { share, writeText };
}

export const NOVEL = 'It was a dark and stormy night. '.repeat(20_000);
