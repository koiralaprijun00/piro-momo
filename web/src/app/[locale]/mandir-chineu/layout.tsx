import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';
import PageSeo, { GameHeading } from '@/components/PageSeo';

// Search title, description and canonical URL for /mandir-chineu (copy lives in lib/seo.ts).
export const generateMetadata = pageMetadata('/mandir-chineu');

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
      <GameHeading path="/mandir-chineu" locale={locale} />
      {children}
      {/* Structured data + "About this page" text, rendered on the server (lib/seoContent.ts). */}
      <PageSeo path="/mandir-chineu" locale={locale} />
    </>
  );
}
