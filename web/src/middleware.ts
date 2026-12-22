import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { PUBLIC_PATHS } from '@/lib/site';

// Create the internationalization middleware
const intlMiddleware = createMiddleware({
  locales: ['en', 'np'],
  defaultLocale: 'en',
  localePrefix: 'always',
  // Don't send next-intl's own hreflang `Link` header: it used the www host, the invalid
  // code 'np' and an x-default that redirects. Each page's <head> has the correct links.
  alternateLinks: false,
});

/** The one public domain. www and any other host get a permanent redirect here. */
const CANONICAL_HOST = 'piromomo.com';

/** Old URLs had no language prefix: /date-converter is now /en/date-converter. */
const OLD_PATHS = new Set(PUBLIC_PATHS.map(({ path }) => path).filter(Boolean));

export default function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const prefersNepali = request.cookies.get('NEXT_LOCALE')?.value === 'np';
  let status = 0;

  // www.piromomo.com → piromomo.com (permanent), so Google sees one site, not two.
  // The path is fixed below in the same step, so old www links need only one redirect.
  if (request.headers.get('host') === `www.${CANONICAL_HOST}`) {
    url.host = CANONICAL_HOST;
    url.port = '';
    url.protocol = 'https';
    status = 308;
  }

  // The old facts page covered Binod's wealth. Keep its aliases in the same language.
  const facts = url.pathname.match(/^\/(?:(en|np)\/)?facts$/);
  const oldPath = url.pathname.replace(/\/$/, '');
  if (facts) {
    url.pathname = `/${facts[1] ?? (prefersNepali ? 'np' : 'en')}/about-binod`;
    status = 301;
  } else if (OLD_PATHS.has(oldPath) || oldPath.startsWith('/gau-khane-katha-with-answers/')) {
    // Permanent for search engines. A visitor who chose Nepali gets a temporary redirect,
    // because browsers remember permanent ones and would ignore a later language change.
    url.pathname = `/${prefersNepali ? 'np' : 'en'}${oldPath}`;
    status = prefersNepali ? 307 : 308;
  }
  if (status) return NextResponse.redirect(url, status);

  const response = intlMiddleware(request);

  // Add security headers
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self), interest-cohort=()');

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
};