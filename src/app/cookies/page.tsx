import type { Metadata } from 'next';
import InfoPageView from '@/components/InfoPageView';
import { englishInfoPages } from '@/content/infoPagesData';
import { buildPageMetadata } from '@/lib/seo';

const page = englishInfoPages['cookies'];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.description,
  lang: 'en',
  currentPath: '/cookies/',
  noindex: page.noindex,
});

export default function Page() {
  return <InfoPageView slug="cookies" lang="en" />;
}
