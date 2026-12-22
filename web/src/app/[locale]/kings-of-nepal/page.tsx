import PageSeo from '@/components/PageSeo';
import KingsOfNepalQuiz from './KingsOfNepalQuiz';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <KingsOfNepalQuiz />
      <PageSeo path="/kings-of-nepal" locale={locale} />
    </>
  );
}
