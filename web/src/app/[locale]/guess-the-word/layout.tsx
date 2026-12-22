import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';
import PageSeo, { GameHeading } from '@/components/PageSeo';

// Search title, description and canonical URL for /guess-the-word (copy lives in lib/seo.ts).
export const generateMetadata = pageMetadata('/guess-the-word');

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <GameHeading path="/guess-the-word" locale={locale} />
      {children}
      {/* Structured data + "About this page" text, rendered on the server (lib/seoContent.ts). */}
      <PageSeo path="/guess-the-word" locale={locale} />
    </>
  );
}
