// @vitest-environment node
// Data mistakes players can see: raw translation keys, unwinnable questions, missing pictures, dead links.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MESSAGES } from './helpers';
import { PUBLIC_PATHS } from '@/lib/site';
import { getLogosByLocale } from '@/app/data/logo-quiz/getLogos';
import { getProductsByLocale } from '@/app/data/spend-binod-money/getProducts';
import { getFestivalsByLocale } from '@/app/data/guess-festival/getFestivals';
import { districtData } from '@/app/data/district-data';
import * as gk from '@/app/data/general-knowledge/getQuestions';

const ROOT = process.cwd();
const sources = readdirSync(join(ROOT, 'src'), { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.tsx?$/.test(file) && !file.includes('__tests__'))
  .map((file) => ({ file, text: readFileSync(join(ROOT, 'src', file), 'utf8') }));

const has = (messages: unknown, key: string) =>
  key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], messages) !== undefined;

describe.each(['en', 'np'] as const)('%s', (locale) => {
  it('has every translation the code asks for', () => {
    const missing: string[] = [];
    for (const { file, text } of sources) {
      // const t = useTranslations('Namespace')  →  t('key')  or  safeT('key')
      const namespaces = new Map(
        [...text.matchAll(/const (\w+) = useTranslations\((?:["']([^"']*)["'])?\)/g)].map(([, name, ns]) => [name, ns ?? ''])
      );
      if (namespaces.has('t')) namespaces.set('safeT', namespaces.get('t')!);
      for (const [, name, key] of text.matchAll(/\b(\w+)\(\s*["']([\w.]+)["']/g)) {
        const ns = namespaces.get(name);
        if (ns === undefined) continue;
        const full = ns ? `${ns}.${key}` : key;
        if (!has(MESSAGES[locale], full)) missing.push(`${file}: ${full}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('has a right answer among the options of every GK question', () => {
    const load = Object.values(gk).find((value) => typeof value === 'function') as (locale: string) => { id: string; options: string[]; correctAnswer: string }[];
    const questions = load(locale);
    expect(questions.length).toBeGreaterThan(100);
    expect(questions.filter((q) => !q.options.includes(q.correctAnswer)).map((q) => q.id)).toEqual([]);
  });

  it('has a picture file for everything it shows', () => {
    const pictures = [
      ...getLogosByLocale(locale).map((logo) => logo.imagePath),
      ...getProductsByLocale(locale).map((product) => product.image),
      ...districtData.map((district) => district.imagePath),
    ].filter((path): path is string => typeof path === 'string' && path.startsWith('/'));
    expect(pictures.filter((path) => !existsSync(join(ROOT, 'public', path)))).toEqual([]);
  });

  it('gives every festival its own name, so options are never ambiguous', () => {
    const names = getFestivalsByLocale(locale).map((festival: { name: string }) => festival.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

it('only shares links to pages that exist', () => {
  const pages = new Set(PUBLIC_PATHS.map(({ path }) => path));
  const dead: string[] = [];
  const texts = [...sources, ...['en', 'np'].map((l) => ({ file: `${l}.json`, text: JSON.stringify(MESSAGES[l as 'en' | 'np']) }))];
  for (const { file, text } of texts) {
    for (const [url, path] of text.matchAll(/https:\/\/piromomo\.com(?:\/(?:en|np|\$\{locale\}))?((?:\/[a-z-]+)+)(?![\w./-])/g)) {
      if (!pages.has(path)) dead.push(`${file}: ${url}`);
    }
  }
  expect(dead).toEqual([]);
});
