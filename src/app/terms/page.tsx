import type { Metadata } from 'next';
import InfoPageView from '@/components/InfoPageView';
import { englishInfoPages } from '@/content/infoPagesData';
import { buildPageMetadata } from '@/lib/seo';

const page = englishInfoPages['terms'];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.description,
  lang: 'en',
  currentPath: '/terms/',
  noindex: page.noindex,
});

export default function Page() {
  return <InfoPageView slug="terms" lang="en" />;
}
