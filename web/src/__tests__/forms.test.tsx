// Forms: pasted novels, no internet, double use, and pressing Back after a redirect.
import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { useRouter } from 'next/navigation';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MESSAGES, NOVEL, renderPage, save, saved } from './helpers';
import { STORAGE_KEYS } from '@/lib/storage';
import FeedbackButton from '@/components/FeedbackButton';
import ProtectedRoute from '@/components/ProtectedRoute';
import NavBar from '@/components/NavBar';
import RiddleTools from '@/components/RiddleTools';
import VerifyEmailPage from '@/app/[locale]/auth/verify-email/page';
import YoKiTyo from '@/app/[locale]/yo-ki-tyo/page';
import RiddlesGame from '@/app/[locale]/gau-khane-katha/RiddlesGamePage';

const auth = vi.hoisted(() => ({ value: { user: null as unknown, loading: false, status: 'signedOut' } }));
vi.mock('@/context/AuthContext', () => ({ useAuth: () => auth.value }));

const events = vi.hoisted(() => [] as string[]);
const sync = vi.hoisted(() => ({ saved: true }));
vi.mock('firebase/auth', () => ({
  signOut: vi.fn(async () => { events.push('signed out'); }),
  sendEmailVerification: vi.fn(),
}));
vi.mock('@/lib/userStats', () => ({
  syncLocalDataToFirestore: vi.fn(async () => { events.push('synced'); return sync.saved; }),
}));

const settle = () => act(async () => { await new Promise((done) => setTimeout(done, 10)); });
const ok = () => Response.json({ success: true, optionA: 1, optionB: 1 });

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  auth.value = { user: null, loading: false, status: 'signedOut' };
  events.length = 0;
  sync.saved = true;
});

type Form = { open: () => Promise<void>; box: () => HTMLTextAreaElement; submit: () => void; limit: string };
const FORMS: [string, Form][] = [
  ['feedback', {
    open: async () => { renderPage(<FeedbackButton />); fireEvent.click(screen.getByLabelText('Give Feedback')); },
    box: () => document.querySelector('#feedback')!,
    submit: () => fireEvent.submit(document.querySelector('#feedback')!.closest('form')!),
    limit: '2,000',
  }],
  ['riddle', {
    open: async () => {
      renderPage(<RiddlesGame localeRiddles={[{ id: 'r', question: 'q', answer: 'a' }]} />);
      fireEvent.click(screen.getByRole('button', { name: MESSAGES.en.Translations.RiddlesGame.submitRiddleButton }));
      fireEvent.change(document.querySelector('#fullName')!, { target: { value: 'Ram' } });
    },
    box: () => document.querySelector('#riddleInput')!,
    submit: () => fireEvent.submit(document.querySelector('#riddleInput')!.closest('form')!),
    limit: '500',
  }],
  ['question', {
    open: async () => {
      renderPage(<YoKiTyo />);
      await settle();
      fireEvent.click(document.querySelector('.bg-yellow-50 button')!);
      fireEvent.change(document.querySelector('#fullName')!, { target: { value: 'Ram' } });
    },
    box: () => document.querySelector('#questionInput')!,
    submit: () => fireEvent.submit(document.querySelector('#questionInput')!.closest('form')!),
    limit: '500',
  }],
];

describe.each(FORMS)('%s form', (_name, form) => {
  const posts = (fetch: ReturnType<typeof vi.fn>) => fetch.mock.calls.filter(([, init]) => init?.method === 'POST');

  it('explains that a pasted novel is too long, and keeps the text', async () => {
    const fetch = vi.fn(async (_url: string, _init?: RequestInit) => ok());
    vi.stubGlobal('fetch', fetch);
    await form.open();
    fireEvent.change(form.box(), { target: { value: NOVEL } });
    form.submit();
    await settle();
    expect(document.body.textContent).toMatch(new RegExp(`too long.*${form.limit}`));
    expect(form.box().value).toBe(NOVEL);
    expect(posts(fetch)).toHaveLength(0);
  });

  it('gives a plain message when offline, and works on the next try', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('Failed to fetch'); }));
    await form.open();
    fireEvent.change(form.box(), { target: { value: 'Something long enough to send' } });
    form.submit();
    await settle();
    expect(document.body.textContent).not.toContain('Failed to fetch');
    expect(document.body.textContent).toMatch(/internet connection/i);
    expect(form.box().value).toBe('Something long enough to send');

    vi.stubGlobal('fetch', vi.fn(async () => ok()));
    form.submit();
    await waitFor(() => expect(document.body.textContent).toMatch(/thank you/i));
  });

  it('says so when the daily limit is reached', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ error: 'x' }, { status: 429 })));
    await form.open();
    fireEvent.change(form.box(), { target: { value: 'Something long enough to send' } });
    form.submit();
    await settle();
    expect(document.body.textContent).toMatch(/tomorrow/i);
  });
});

describe('feedback box after a message was sent', () => {
  it('a new message is not closed or wiped by the previous thank-you', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ok()));
    vi.useFakeTimers();
    renderPage(<FeedbackButton />);
    const open = () => fireEvent.click(screen.getByLabelText('Give Feedback'));
    open();
    fireEvent.change(document.querySelector('#feedback')!, { target: { value: 'first' } });
    fireEvent.submit(document.querySelector('#feedback')!.closest('form')!);
    await act(async () => { await vi.advanceTimersByTimeAsync(10); });
    expect(screen.getByText('Thank You!')).toBeTruthy();
    fireEvent.keyDown(window, { key: 'Escape' });

    open();
    fireEvent.change(document.querySelector('#feedback')!, { target: { value: 'second' } });
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); });
    expect(document.querySelector<HTMLTextAreaElement>('#feedback')?.value).toBe('second');
  });
});

describe('Back button after an automatic redirect', () => {
  // `push` would leave the redirecting page in history, so Back would bounce forward forever.
  it.each([
    ['signedOut', '/en/auth/signin'],
    ['unverified', '/en/auth/verify-email'],
  ])('profile while %s', (status, target) => {
    auth.value = { user: null, loading: false, status };
    renderPage(<ProtectedRoute locale="en">secret</ProtectedRoute>);
    expect(useRouter().replace).toHaveBeenCalledWith(target);
    expect(useRouter().push).not.toHaveBeenCalled();
  });

  it.each([
    ['signed out', null, '/en/auth/signin'],
    ['already verified', { emailVerified: true, email: 'a@example.com' }, '/en/profile'],
  ])('verify-email while %s', async (_name, user, target) => {
    auth.value = { user, loading: false, status: 'x' };
    renderPage(<VerifyEmailPage params={Promise.resolve({ locale: 'en' })} />);
    await settle();
    expect(useRouter().replace).toHaveBeenCalledWith(target);
    expect(useRouter().push).not.toHaveBeenCalled();
  });
});

describe('signing out', () => {
  const signOut = async () => {
    auth.value = { user: { uid: 'u1', email: 'a@example.com', displayName: 'A', providerData: [] }, loading: false, status: 'verified' };
    save(STORAGE_KEYS.lifeChecklist, { trek: true });
    renderPage(<NavBar />);
    await settle();
    const menu = document.querySelector<HTMLElement>('[aria-label="User menu"], [aria-haspopup="true"]');
    if (menu) fireEvent.click(menu);
    fireEvent.click(screen.getAllByRole('button', { name: /sign out/i })[0]);
    await settle();
  };

  it('saves progress to the account before clearing this device', async () => {
    await signOut();
    expect(events).toEqual(['synced', 'signed out']);
    expect(saved(STORAGE_KEYS.lifeChecklist)).toBeNull();
  });

  it('keeps progress and stays signed in if it cannot be saved and the player cancels', async () => {
    sync.saved = false;
    window.confirm = vi.fn(() => false);
    await signOut();
    expect(events).toEqual(['synced']);
    expect(saved(STORAGE_KEYS.lifeChecklist)).toEqual({ trek: true });
  });
});

describe('riddle search', () => {
  it('does not print a pasted novel back onto the page', async () => {
    renderPage(<RiddleTools locale="en" />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: NOVEL } });
    await waitFor(() => expect(screen.getByRole('status').textContent).toMatch(/No riddle matches/), { timeout: 5000 });
    expect(screen.getByRole('status').textContent!.length).toBeLessThan(200);
  });
});
