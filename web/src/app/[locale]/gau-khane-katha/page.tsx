import { riddlesData } from '@/app/data/gau-khane-katha/gau-khane-katha-data';
import RiddlesGamePage from './RiddlesGamePage';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <RiddlesGamePage localeRiddles={riddlesData[locale === 'np' ? 'np' : 'en']} />;
}
