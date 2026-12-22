import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';
import PageSeo, { GameHeading } from '@/components/PageSeo';

// Search title, description and canonical URL for /guess-festival (copy lives in lib/seo.ts).
export const generateMetadata = pageMetadata('/guess-festival');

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
      <GameHeading path="/guess-festival" locale={locale} />
      {children}
      {/* Structured data + "About this page" text, rendered on the server (lib/seoContent.ts). */}
      <PageSeo path="/guess-festival" locale={locale} />
    </>
  );
}
