import type { Metadata } from 'next';
import InfoPageView from '@/components/InfoPageView';
import { englishInfoPages } from '@/content/infoPagesData';
import { buildPageMetadata } from '@/lib/seo';

const page = englishInfoPages['privacy'];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.description,
  lang: 'en',
  currentPath: '/privacy/',
  noindex: page.noindex,
});

export default function Page() {
  return <InfoPageView slug="privacy" lang="en" />;
}
