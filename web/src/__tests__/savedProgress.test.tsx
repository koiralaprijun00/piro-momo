// Saved progress must survive damaged storage, a full disk, a second tab and a reload.
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { otherTabSaves, renderPage, save, saved } from './helpers';
import { englishRiddles } from '@/app/data/gau-khane-katha/gaukhanedata-en';
import { getLogosByLocale } from '@/app/data/logo-quiz/getLogos';
import { STORAGE_KEYS } from '@/lib/storage';
import Checklist from '@/app/[locale]/life-checklist/page';
import GuessTheWord from '@/app/[locale]/guess-the-word/page';
import Festival from '@/app/[locale]/guess-festival/page';
import Temple from '@/app/[locale]/mandir-chineu/page';
import Districts from '@/app/[locale]/name-districts/page';
import LogoQuiz from '@/app/[locale]/chineu-ta/page';
import Kings from '@/app/[locale]/kings-of-nepal/KingsOfNepalQuiz';
import RiddlesGame from '@/app/[locale]/gau-khane-katha/RiddlesGamePage';
import GkQuiz from '@/app/[locale]/general-knowledge/NepalGKQuiz';
import FirstsQuiz from '@/components/FirstOfNepalQuiz';

const riddles = englishRiddles.slice(0, 5);
const gkQuestions = [{ id: 'q1', question: 'Capital?', options: ['Kathmandu', 'Pokhara'], correctAnswer: 'Kathmandu' }];

const GAMES: [name: string, key: string, page: () => React.ReactElement][] = [
  ['checklist', STORAGE_KEYS.lifeChecklist, () => <Checklist />],
  ['word game stats', STORAGE_KEYS.vocabStats, () => <GuessTheWord />],
  ['word game session', STORAGE_KEYS.vocabSession, () => <GuessTheWord />],
  ['festival', STORAGE_KEYS.guessFestival, () => <Festival />],
  ['temple', STORAGE_KEYS.mandirChineu, () => <Temple />],
  ['districts', STORAGE_KEYS.nameDistricts, () => <Districts />],
  ['logo quiz', STORAGE_KEYS.logoQuiz('en'), () => <LogoQuiz />],
  ['kings', STORAGE_KEYS.kingsOfNepal, () => <Kings />],
  ['riddles', STORAGE_KEYS.gauKhaneKatha, () => <RiddlesGame localeRiddles={riddles} />],
  ['general knowledge', STORAGE_KEYS.generalKnowledge, () => <GkQuiz gkQuestions={gkQuestions} />],
  ['firsts', STORAGE_KEYS.firstOfNepal, () => <FirstsQuiz locale="en" />],
];

const settle = () => act(async () => { await new Promise((done) => setTimeout(done, 10)); });
const checklistCard = (index: number) => {
  const cards = document.querySelectorAll<HTMLElement>('.cursor-pointer');
  return cards[index];
};
const typeKing = (name: string) =>
  fireEvent.change(screen.getByRole('textbox'), { target: { value: name } });

describe.each(GAMES)('%s', (_name, key, page) => {
  it.each(['{oops', 'null', '{}', '[]', '"text"', '7', '{"wordStats":null,"correctAnswers":7,"answers":null}'])(
    'opens when its saved data is damaged: %s',
    async (damaged) => {
      vi.spyOn(console, 'error').mockImplementation(() => {});
      localStorage.setItem(key, damaged);
      renderPage(page());
      await settle();
      expect(document.body.textContent).not.toMatch(/something went wrong/i);
      expect(document.body.textContent?.length).toBeGreaterThan(5);
    }
  );

  it('opens when the browser refuses to save', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    renderPage(page());
    await settle();
    expect(document.body.textContent).not.toMatch(/something went wrong/i);
  });
});

describe('two tabs open', () => {
  it('checklist keeps items ticked in the other tab', async () => {
    renderPage(<Checklist />);
    await settle();
    otherTabSaves(STORAGE_KEYS.lifeChecklist, { from_other_tab: true });
    fireEvent.click(checklistCard(0));
    await settle();
    const ticked = saved(STORAGE_KEYS.lifeChecklist);
    expect(ticked.from_other_tab).toBe(true);
    expect(Object.values(ticked).filter(Boolean)).toHaveLength(2);
  });

  it('kings keeps names found in the other tab', async () => {
    renderPage(<Kings />);
    otherTabSaves(STORAGE_KEYS.kingsOfNepal, { correctAnswers: ['birendra_bir_bikram_shah'], gameOver: false, gaveUp: false });
    typeKing('Tribhuvan');
    expect(saved(STORAGE_KEYS.kingsOfNepal).correctAnswers).toEqual(['birendra_bir_bikram_shah', 'tribhuvan_bir_bikram_shah']);
  });

  it('riddles keeps riddles solved in the other tab', () => {
    renderPage(<RiddlesGame localeRiddles={riddles} />);
    otherTabSaves(STORAGE_KEYS.gauKhaneKatha, { score: 9, streak: 2, bestStreak: 4, answeredRiddles: ['other'] });
    const shown = riddles.find((r) => screen.queryByText(r.question))!;
    fireEvent.change(document.querySelector('#answer')!, { target: { value: shown.answer } });
    fireEvent.submit(document.querySelector('#answer')!.closest('form')!);
    expect(saved(STORAGE_KEYS.gauKhaneKatha)).toMatchObject({ score: 10, streak: 3, answeredRiddles: ['other', shown.id] });
  });

  it('districts keeps districts named in the other tab', async () => {
    renderPage(<Districts />);
    otherTabSaves(STORAGE_KEYS.nameDistricts, { correctGuesses: ['kathmandu', 'jhapa'], bestStreak: 5 });
    await settle();
    expect(document.querySelectorAll('[aria-label="Pagination"] .bg-green-500')).toHaveLength(2);
    expect(saved(STORAGE_KEYS.nameDistricts)).toMatchObject({ correctGuesses: ['kathmandu', 'jhapa'], bestStreak: 5 });
  });

  it('logo quiz: a tab left open does not undo a logo solved in the other one', () => {
    vi.useFakeTimers();
    renderPage(<LogoQuiz />);
    const key = STORAGE_KEYS.logoQuiz('en');
    const state = saved(key);
    const id = state.logos[0].id;
    otherTabSaves(key, { ...state, score: 1, correctAnswers: { ...state.correctAnswers, [id]: true } });
    act(() => { vi.advanceTimersByTime(3000); }); // this tab's clock keeps ticking and saving
    expect(saved(key)).toMatchObject({ score: 1 });
    expect(saved(key).correctAnswers[id]).toBe(true);
  });

  it('two open tabs do not answer each other forever', async () => {
    renderPage(<Kings />);
    await settle();
    const write = vi.spyOn(Storage.prototype, 'setItem');
    const fromOther = { correctAnswers: ['birendra_bir_bikram_shah'], gameOver: false, gaveUp: false, lastPlayed: 'then' };
    otherTabSaves(STORAGE_KEYS.kingsOfNepal, fromOther);
    await settle();
    expect(write).toHaveBeenCalledTimes(1); // the other tab's own write, and no echo
  });

  it('opening a second tab never blanks the save, even for a moment', async () => {
    save(STORAGE_KEYS.kingsOfNepal, { correctAnswers: ['birendra_bir_bikram_shah'], gameOver: false, gaveUp: false });
    const write = vi.spyOn(Storage.prototype, 'setItem');
    renderPage(<Kings />);
    await settle();
    for (const [, value] of write.mock.calls) expect(JSON.parse(value).correctAnswers).toHaveLength(1);
  });
});

describe('starting again, then reloading', () => {
  it('riddles: the finished game does not come back', async () => {
    save(STORAGE_KEYS.gauKhaneKatha, { score: 5, streak: 2, bestStreak: 4, answeredRiddles: riddles.map((r) => r.id) });
    const first = renderPage(<RiddlesGame localeRiddles={riddles} />);
    fireEvent.click(await screen.findByRole('button', { name: 'Play Again' }));
    first.unmount();
    renderPage(<RiddlesGame localeRiddles={riddles} />);
    await settle();
    expect(screen.queryByRole('button', { name: 'Play Again' })).toBeNull();
    expect(screen.getByLabelText('Score 0')).toBeTruthy();
    expect(saved(STORAGE_KEYS.gauKhaneKatha).bestStreak).toBe(4);
  });

  it('festival: the old score does not come back', async () => {
    save(STORAGE_KEYS.guessFestival, { score: 7, streak: 3, bestStreak: 9, festivalHistory: [] });
    const first = renderPage(<Festival />);
    await waitFor(() => expect(screen.getAllByLabelText('Score 7').length).toBeGreaterThan(0));
    fireEvent.click(screen.getAllByRole('button', { name: /restart/i })[0]);
    first.unmount();
    renderPage(<Festival />);
    await settle();
    expect(screen.queryByLabelText('Score 7')).toBeNull();
    expect(saved(STORAGE_KEYS.guessFestival).bestStreak).toBe(9);
  });
});

describe('logo quiz attempts', () => {
  const input = () => document.querySelector<HTMLInputElement>('input[data-logo-id]')!;
  const attempts = (id: string) => saved(STORAGE_KEYS.logoQuiz('en')).attemptCounts[id];

  it('counts one wrong answer once, however often Enter is pressed', () => {
    renderPage(<LogoQuiz />);
    const id = input().dataset.logoId!;
    fireEvent.change(input(), { target: { value: 'wrong' } });
    for (let i = 0; i < 3; i++) fireEvent.keyDown(input(), { key: 'Enter' });
    expect(attempts(id)).toBe(1);
    fireEvent.change(input(), { target: { value: 'also wrong' } });
    fireEvent.keyDown(input(), { key: 'Enter' });
    expect(attempts(id)).toBe(2);
  });

  it('lets the right arrow move the cursor without using an attempt', () => {
    renderPage(<LogoQuiz />);
    const id = input().dataset.logoId!;
    fireEvent.change(input(), { target: { value: 'nabl' } });
    fireEvent.keyDown(input(), { key: 'ArrowRight' });
    expect(attempts(id)).toBe(0);
  });

  it('still accepts a right answer', () => {
    renderPage(<LogoQuiz />);
    const logo = getLogosByLocale('en').find((l) => l.id === input().dataset.logoId)!;
    fireEvent.change(input(), { target: { value: logo.name } });
    fireEvent.keyDown(input(), { key: 'Enter' });
    expect(saved(STORAGE_KEYS.logoQuiz('en')).score).toBe(1);
    expect(within(document.body).getAllByRole('textbox').length).toBeGreaterThan(0);
  });
});
