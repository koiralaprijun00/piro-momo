// Mashing keys, pressing things twice and typing nonsense must not cheat or confuse a game.
import { act, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MESSAGES, renderPage, save, saved, stubShare } from './helpers';
import { STORAGE_KEYS } from '@/lib/storage';
import { getFestivalsByLocale } from '@/app/data/guess-festival/getFestivals';
import { initialWordList } from '@/app/guess-the-word/data';
import FirstsQuiz from '@/components/FirstOfNepalQuiz';
import GuessTheWord from '@/app/[locale]/guess-the-word/page';
import Temple from '@/app/[locale]/mandir-chineu/page';
import Spend from '@/app/[locale]/spend/page';
import Checklist from '@/app/[locale]/life-checklist/page';
import YoKiTyo from '@/app/[locale]/yo-ki-tyo/page';
import Festival from '@/app/[locale]/guess-festival/page';
import Kings from '@/app/[locale]/kings-of-nepal/KingsOfNepalQuiz';
import LogoQuiz from '@/app/[locale]/chineu-ta/page';
import GkQuiz from '@/app/[locale]/general-knowledge/NepalGKQuiz';
import RiddlesGame from '@/app/[locale]/gau-khane-katha/RiddlesGamePage';

const settle = (ms = 10) => act(async () => { await new Promise((done) => setTimeout(done, ms)); });

describe('Firsts of Nepal quiz', () => {
  const items = Object.values(MESSAGES.en.firstsOfNepal.items) as { category: string; name: string }[];
  const answer = (right: boolean) => {
    const question = screen.getByText(/^Name Nepal's first:/).textContent!;
    const item = items.find((i) => question === `Name Nepal's first: ${i.category}`)!;
    const box = screen.getByPlaceholderText('Type your answer...');
    fireEvent.change(box, { target: { value: right ? item.name : 'nobody' } });
    fireEvent.keyDown(box, { key: 'Enter' });
  };

  it('says Correct! for a right answer that follows a wrong one', () => {
    renderPage(<FirstsQuiz locale="en" />);
    fireEvent.click(screen.getByRole('button'));
    answer(false);
    expect(screen.getByText('Incorrect')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: MESSAGES.en.firstsOfNepal.nextQuestion }));
    answer(true);
    expect(screen.getByText('Correct!')).toBeTruthy();
  });
});

describe('Guess the Word', () => {
  const medium = initialWordList.filter((w) => w.difficulty === 'medium');
  const later = new Date(Date.now() + 9e8).toISOString();
  const start = () => {
    fireEvent.click(screen.getByRole('button', { name: 'Start Learning Session' }));
    act(() => { vi.advanceTimersByTime(50); });
  };
  const waitForMeaning = () => {
    for (let second = 0; second < 11; second++) act(() => { vi.advanceTimersByTime(1000); });
  };
  /** Leaves only the given words due for review. */
  const onlyDue = (ids: number[]) => {
    const done = medium.filter((w) => !ids.includes(w.id)).map((w) => w.id);
    save(STORAGE_KEYS.vocabStats, {
      wordStats: Object.fromEntries(done.map((id) => [id, { id, correctCount: 1, incorrectCount: 0, lastSeen: later, easeFactor: 2.5, interval: 6 }])),
      nextReviewDate: Object.fromEntries(done.map((id) => [id, later])),
    });
  };

  it('ends the session after the last word instead of asking it again', () => {
    vi.useFakeTimers();
    onlyDue([medium[0].id]);
    renderPage(<GuessTheWord />);
    start();
    waitForMeaning();
    fireEvent.keyDown(window, { key: 'y' });
    act(() => { vi.advanceTimersByTime(500); });
    expect(screen.queryByRole('button', { name: 'End Session' })).toBeNull();
  });

  it('never asks the same word twice in one session', () => {
    vi.useFakeTimers();
    onlyDue([medium[0].id, medium[1].id]);
    renderPage(<GuessTheWord />);
    start();
    for (let i = 0; i < 2; i++) {
      waitForMeaning();
      fireEvent.keyDown(window, { key: 'y' });
      act(() => { vi.advanceTimersByTime(500); });
    }
    expect(screen.queryByRole('button', { name: 'End Session' })).toBeNull();
    const stats = saved(STORAGE_KEYS.vocabStats).wordStats;
    expect([stats[medium[0].id].correctCount, stats[medium[1].id].correctCount]).toEqual([1, 1]);
  });

  it('does not grade a word while the "End session?" question is open', () => {
    vi.useFakeTimers();
    renderPage(<GuessTheWord />);
    start();
    waitForMeaning();
    fireEvent.click(screen.getByRole('button', { name: 'End Session' }));
    fireEvent.keyDown(window, { key: 'y' });
    expect(screen.getByText('Known: 0')).toBeTruthy();
  });

  it('Enter on a difficulty button picks it, and does not start the game', async () => {
    renderPage(<GuessTheWord />);
    screen.getByRole('button', { name: /Easy/ }).focus();
    await userEvent.keyboard('{Enter}');
    await settle();
    expect(screen.getByRole('button', { name: /Easy/ }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Start Learning Session' })).toBeTruthy();
  });

  it('Enter starts the game as soon as the setup box opens', async () => {
    renderPage(<GuessTheWord />);
    await settle();
    await userEvent.keyboard('{Enter}');
    await settle(50);
    expect(screen.queryByRole('button', { name: 'Start Learning Session' })).toBeNull();
  });
});

describe('Guess the Festival', () => {
  const all = [...getFestivalsByLocale('en'), ...getFestivalsByLocale('np')];
  const T = MESSAGES.en.Translations;
  const choices = () => [...document.querySelectorAll<HTMLElement>('.space-y-2 > *')];
  const current = () => all.find((f) => screen.queryByRole('heading', { name: f.question }))!;
  const pick = (right: boolean) => {
    const festival = current();
    const button = choices().find((c) => (c.textContent === festival.name) === right)!;
    const picked = button.textContent!;
    fireEvent.click(button);
    return { festival, picked };
  };

  it('a wrong guess keeps every choice, marks both answers and does not offer a retry', () => {
    renderPage(<Festival />);
    const before = choices().map((c) => c.textContent!);
    const { festival, picked } = pick(false);
    const after = choices().map((c) => c.textContent!);
    expect(after).toHaveLength(before.length);
    before.forEach((name, i) => expect(after[i].startsWith(name)).toBe(true));
    expect(after.find((c) => c.startsWith(festival.name))).toContain(T.correctAnswer);
    expect(after.find((c) => c.startsWith(picked))).toContain(T.yourAnswer);
    expect(screen.queryByText(/try again/i)).toBeNull();
    expect(document.activeElement?.textContent).toBe(T.incorrect);
  });

  it('a right guess shows the points, and Next comes after the fact', () => {
    renderPage(<Festival />);
    const { festival } = pick(true);
    expect(document.activeElement?.textContent).toBe(`${T.correct} +1 ${T.points}`);
    const next = screen.getByRole('button', { name: T.nextFestival });
    const fact = [...document.querySelectorAll('p')].find((p) => p.textContent === festival.fact)!;
    expect(fact.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(next);
    expect(document.activeElement?.textContent).toBe(current().question);
    expect(choices().every((c) => c.tagName === 'BUTTON')).toBe(true);
  });

  it("says time's up when the clock runs out, and marks no choice as the player's", () => {
    vi.useFakeTimers();
    renderPage(<Festival />);
    fireEvent.click(screen.getAllByRole('button', { name: MESSAGES.en.Translations.games.guessFestival.Timed })[0]);
    for (let second = 0; second < 30; second++) act(() => { vi.advanceTimersByTime(1000); });
    expect(document.activeElement?.textContent).toBe(T.timeUp);
    expect(screen.queryByText(T.yourAnswer)).toBeNull();
    expect(screen.getByText(T.correctAnswer)).toBeTruthy();
  });
});

describe('Guess the Temple', () => {
  it('leaves Enter alone on links and buttons elsewhere on the page', async () => {
    const clicked = vi.fn();
    renderPage(<><button onClick={clicked}>Change language</button><Temple /></>);
    await settle();
    screen.getByText('Change language').focus();
    await userEvent.keyboard('{Enter}');
    expect(clicked).toHaveBeenCalledTimes(1);
  });

  it('holding Enter does not skip past the answer', async () => {
    renderPage(<Temple />);
    await settle();
    const box = document.querySelector<HTMLInputElement>('#temple-guess')!;
    fireEvent.change(box, { target: { value: 'zzz' } });
    box.focus();
    await userEvent.keyboard('{Enter>4/}'); // key held down: one press, then repeats
    expect(document.querySelector('#temple-guess')).toBeNull(); // still showing the answer
  });

  it('Enter still moves on to the next temple after an answer', async () => {
    renderPage(<Temple />);
    await settle();
    const box = document.querySelector<HTMLInputElement>('#temple-guess')!;
    fireEvent.change(box, { target: { value: 'zzz' } });
    box.focus();
    await userEvent.keyboard('{Enter}');
    expect(document.querySelector('#temple-guess')).toBeNull();
    await userEvent.keyboard('{Enter}');
    expect(document.querySelector('#temple-guess')).toBeTruthy();
  });
});

describe('Spend', () => {
  const quantity = () => screen.getAllByRole<HTMLInputElement>('spinbutton')[0];
  const sold = () => screen.getAllByText(/^NPR -?[\d,.]+$/).map((e) => e.textContent!);

  it.each(['0.5', '1.5', '-3', '2.999'])('sells only whole things: %s', (typed) => {
    renderPage(<Spend />);
    fireEvent.change(quantity(), { target: { value: typed } });
    expect(Number.isInteger(Number(quantity().value))).toBe(true);
    fireEvent.click(screen.getAllByRole('button', { name: /^Sell/ })[0]);
    expect(sold().some((text) => text.includes('-'))).toBe(false);
  });

  it('shows an empty receipt again once everything is sold', () => {
    renderPage(<Spend />);
    const empty = MESSAGES.en.Translations.noPurchases;
    expect(screen.getByText(empty)).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button', { name: /^Buy/ })[0]);
    expect(screen.queryByText(empty)).toBeNull();
    fireEvent.click(screen.getAllByRole('button', { name: /^Sell/ })[0]);
    expect(screen.getByText(empty)).toBeTruthy();
  });
});

describe('Riddles', () => {
  it('pressing Enter on an empty-looking box does not use an attempt', () => {
    renderPage(<RiddlesGame localeRiddles={[{ id: 'r1', question: 'What?', answer: 'that' }]} />);
    const box = document.querySelector('#answer')!;
    fireEvent.change(box, { target: { value: '   ' } });
    fireEvent.submit(box.closest('form')!);
    expect(screen.getByText('1/3')).toBeTruthy();
  });
});

describe('closing the share sheet without sharing', () => {
  const gk = [{ id: 'q1', question: 'Capital?', options: ['Kathmandu', 'Pokhara'], correctAnswer: 'Kathmandu' }];
  const PAGES: [string, () => React.ReactElement, () => void][] = [
    ['checklist', () => <Checklist />, () => fireEvent.click(document.querySelector('.cursor-pointer')!)],
    ['yo ki tyo', () => <YoKiTyo />, () => fireEvent.click(document.querySelectorAll<HTMLElement>('main button, .grid button, button.w-full')[0])],
    ['temple', () => <Temple />, () => {}],
    ['festival', () => <Festival />, () => fireEvent.click(document.querySelectorAll('.space-y-2 button')[0])],
    ['kings', () => <Kings />, () => fireEvent.click(screen.getByRole('button', { name: /^Give Up/ }))],
    ['logo quiz', () => <LogoQuiz />, () => fireEvent.click(screen.getByRole('button', { name: 'Submit All' }))],
    ['general knowledge', () => <GkQuiz gkQuestions={gk} />, () => fireEvent.click(screen.getByRole('button', { name: /Kathmandu/ }))],
    ['spend', () => <Spend />, () => {}],
  ];

  // AbortError: closed by the player. InvalidStateError: the button was pressed twice.
  it.each(PAGES.flatMap((p) => [[...p, 'AbortError'], [...p, 'InvalidStateError']] as const))(
    '%s copies nothing and shows no message',
    async (_name, page, play, errorName) => {
      vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.stubGlobal('fetch', vi.fn(async () => Response.json({ optionA: 1, optionB: 1 })));
      save(STORAGE_KEYS.mandirChineu, { score: 500, highScore: 500, completedRounds: 1 });
      save(STORAGE_KEYS.guessFestival, { score: 7, streak: 1, bestStreak: 1, festivalHistory: [] });
      const { share, writeText } = stubShare(errorName);
      renderPage(page());
      await settle();
      play();
      await settle();
      fireEvent.click(screen.getAllByRole('button', { name: /^share/i })[0]);
      await settle();
      expect(share).toHaveBeenCalledTimes(1);
      expect(writeText).not.toHaveBeenCalled();
      expect(window.alert).not.toHaveBeenCalled();
      expect(screen.queryByText('Twitter')).toBeNull();
    }
  );

  it('falls back to copying when sharing really fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { writeText } = stubShare('NotAllowedError');
    renderPage(<Checklist />);
    await settle();
    fireEvent.click(document.querySelector('.cursor-pointer')!);
    fireEvent.click(screen.getAllByRole('button', { name: /^share/i })[0]);
    await settle();
    expect(writeText).toHaveBeenCalledTimes(1);
  });
});
