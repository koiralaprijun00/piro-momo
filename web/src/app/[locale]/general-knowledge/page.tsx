import { getQuestionsByLocale } from '@/app/data/general-knowledge/getQuestions';
import NepalGKQuiz from './NepalGKQuiz';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <NepalGKQuiz gkQuestions={getQuestionsByLocale(locale)} />;
}
