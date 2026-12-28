import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// Never load ads, or reach the real Firebase project, from a test.
vi.mock('@/components/AdSenseGoogle', () => ({ default: () => null }));
vi.mock('@/lib/firebase', () => ({ app: {}, auth: {}, db: {} }));

const router = { push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), back: vi.fn(), prefetch: vi.fn() };
vi.mock('next/navigation', async (original) => ({
  ...(await original<typeof import('next/navigation')>()),
  useRouter: () => router,
  usePathname: () => '/en',
}));
vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={String(href)} {...rest}>{children}</a>
  ),
}));

// Browser features jsdom does not have. (Some tests run in Node, without a page.)
const inBrowser = typeof window !== 'undefined';
if (inBrowser) Element.prototype.scrollIntoView = () => {};
globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} };

beforeEach(() => {
  if (!inBrowser) return;
  localStorage.clear();
  router.push.mockClear();
  router.replace.mockClear();
  window.alert = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
